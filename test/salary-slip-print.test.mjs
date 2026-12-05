// Salary slip print/PDF layout — v3 category-wise redesign (2026-12-05).
// Executes the REAL print helpers (extracted by name) from js/payroll.js
// against a fake DOM, plus source-level checks on js/payroll.js and
// index.html. Every check below FAILS on the pre-fix (v2) code: the v2
// helpers render one row per student (not per category), there is no
// _slipPrintGroups, the header uses an "AH" text monogram instead of the
// real logo, and the print CSS has no font resets (the live PDF jammed
// every word together: "SALARYSLIP", "PayPeriod:December2026").
// The jam trigger is `letter-spacing: normal` in the print CSS:
// html2canvas 1.4.1 renders every space zero-width when letter-spacing
// computes to normal (verified by bisection 2026-12-05: normal jams,
// .02em is clean). The print CSS must therefore use an explicit length
// (.02em) in the universal reset, never "normal" — a check below guards it.
// Run from the repo root: node test/salary-slip-print.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PAYROLL_SRC = fs.readFileSync(path.join(REPO_ROOT, 'js/payroll.js'), 'utf8');
const INDEX_SRC = fs.readFileSync(path.join(REPO_ROOT, 'index.html'), 'utf8');

const results = [];
function check(name, cond, detail = '') {
  results.push({ name, pass: !!cond });
  console.log((cond ? 'PASS' : 'FAIL') + ' | ' + name + (detail && !cond ? ' :: ' + detail : ''));
}

// Brace scanner that skips string literals, template literals and
// comments (copied from test/trials-audit-batch1.test.mjs).
function extractFunction(src, name) {
  let start = src.indexOf(`function ${name}(`);
  if (start < 0) throw new Error('function not found: ' + name);
  if (src.slice(start - 6, start) === 'async ') start -= 6;
  let i = src.indexOf('(', start);
  let parens = 0;
  let state = null;
  let escaped = false;
  const scan = (from, stopAt) => {
    for (let k = from; k < src.length; k++) {
      const c = src[k];
      const next = src[k + 1];
      if (state === 'line') { if (c === '\n') state = null; continue; }
      if (state === 'block') { if (c === '*' && next === '/') { state = null; k++; } continue; }
      if (state === "'" || state === '"' || state === '`') {
        if (escaped) { escaped = false; continue; }
        if (c === '\\') { escaped = true; continue; }
        if (c === state) state = null;
        continue;
      }
      if (c === '/' && next === '/') { state = 'line'; k++; continue; }
      if (c === '/' && next === '*') { state = 'block'; k++; continue; }
      if (c === "'" || c === '"' || c === '`') { state = c; continue; }
      if (stopAt(k, c)) return k;
    }
    return -1;
  };
  i = scan(i, (k, c) => {
    if (c === '(') parens++;
    else if (c === ')') { parens--; if (parens === 0) return true; }
    return false;
  });
  if (i < 0) throw new Error('unbalanced parens extracting ' + name);
  let j = src.indexOf('{', i);
  let depth = 0;
  state = null;
  escaped = false;
  j = scan(j, (k, c) => {
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return true; }
    return false;
  });
  if (j < 0) throw new Error('unbalanced braces extracting ' + name);
  return src.slice(start, j + 1);
}

function makeElement() {
  const classes = new Set();
  return {
    value: '', innerText: '', innerHTML: '', textContent: '', className: '', checked: false, disabled: false,
    dataset: {}, style: {},
    classList: {
      add: (...cs) => cs.forEach(c => classes.add(c)),
      remove: (...cs) => cs.forEach(c => classes.delete(c)),
      toggle: (c, force) => { if (force === undefined) { classes.has(c) ? classes.delete(c) : classes.add(c); } else if (force) classes.add(c); else classes.delete(c); },
      contains: (c) => classes.has(c)
    },
    appendChild: () => {},
    querySelectorAll: () => []
  };
}

// Fake DOM: the print area (empty until rendered) and the modal, which
// stays hidden here so the print helpers read the slip data (not live
// modal inputs) — the same path downloadSalarySlipPDF takes when the
// modal is closed.
const areaEl = makeElement();
const modalEl = makeElement();
modalEl.classList.add('hidden');
const fakeDocument = {
  getElementById: (id) => (id === 'salarySlipPrintArea' ? areaEl : id === 'modalSalarySlip' ? modalEl : null),
  querySelectorAll: () => [],
  createElement: () => makeElement()
};

// Gulfam Khan, December 2026 (same figures as the approved mockup v3).
function student(i, name, course, base, inc, final, extra = {}) {
  return {
    index: i, student_id: `STU-${100 + i}`, student_name: name,
    course_label: course,
    schedule_text: '1 Slot \u2022 5 Days / Week (31 / 31 Days (Full Month))',
    proration_label: '31 / 31 Days (Full Month)',
    is_prorated: false, base_rate: base, increment: inc,
    final_rate: final, calculated_rate: final,
    full_monthly_rate: base + inc, joining_date: '2026-11-02',
    ...extra
  };
}
function slip(students, over = {}) {
  return {
    teacher_id: 'TCH-MVTUKKN0-3S3K', teacher_name: 'Gulfam Khan',
    month: 'December 2026', joining_date: '2025-11-25',
    seniority_increment: 200, floor_amount: 20000,
    bonus: 0, deduction: 0, remarks: '',
    advance_deducted: 0, cover_out: 0, cover_in: 0,
    status: 'Processing', frozen: false,
    assigned_students: students,
    ...over
  };
}
const SHORT = slip([
  student(1, 'Sahaan', 'English Translation & Tafseer', 4500, 0, 4500),
  student(2, 'Hayyan', 'English Translation & Tafseer', 4500, 0, 4500),
  student(3, 'Yousef swedan', 'Quran Reading with Tajweed', 2200, 200, 2400)
]);
const TAFSEER = ['Sahaan', 'Hayyan'];
const TAJWEED = ['Yousef swedan', 'Anfal', 'Naell', 'Issa', 'Nuru', 'Affan mulla',
  'Arham maqsuood', 'Zaran', 'Ayra', 'Aariana', 'Daaniyah Zainab',
  'Areeba Anaum', 'Mohammed Usman', 'Hamdan'];
const NOORANI = ['Muwahid', 'Ahyan ud din', 'Sideque', 'Muhammad', 'Musa Jalloh',
  'Yousaf Canada'];
const LONG = slip(
  TAFSEER.map((n, i) => student(i + 1, n, 'English Translation & Tafseer', 4500, 0, 4500))
    .concat(TAJWEED.map((n, i) => student(3 + i, n, 'Quran Reading with Tajweed', 2200, 200, 2400)))
    .concat(NOORANI.map((n, i) => student(17 + i, n, 'Noorani Qaida', 2200, 200, 2400)))
);
// LONG: 2 x 4,500 + 14 x 2,400 + 6 x 2,400 = 57,000 (over the 20,000 floor).
const PRORATED = slip(
  TAFSEER.map((n, i) => student(i + 1, n, 'English Translation & Tafseer', 4500, 0, 4500))
    .concat(TAJWEED.map((n, i) => student(3 + i, n, 'Quran Reading with Tajweed', 2200, 200,
      n === 'Ayra' ? 2127 : 2400,
      n === 'Ayra' ? { is_prorated: true, calculated_rate: 2127, proration_label: '29 / 30 Days \u2022 From 2026-11-02' } : {})))
    .concat(NOORANI.map((n, i) => student(17 + i, n, 'Noorani Qaida', 2200, 200, 2400)))
);
// PRORATED subtotal: 9,000 + 13 x 2,400 + 2,127 + 14,400 = 56,727.
const FIXED = slip([], { pay_basis: 'fixed', base_subtotal: 40000 });
const WITH_DEDUCTIONS = slip(
  [student(1, 'Sahaan', 'English Translation & Tafseer', 4500, 0, 4500)],
  { deduction: 1500, advance_deducted: 2000, bonus: 500 }
);

// --- Extract the REAL print helpers and run them against the fake DOM ---
// Missing helpers (old code) fail LOUDLY as named FAILs, not a crash.
const helperNames = ['_slipPrintMoney', '_slipPrintNum', '_slipPrintGroups', '_slipPrintTotals', 'renderSlipPrintArea'];
const helperParts = [];
let helpersMissing = false;
for (const n of helperNames) {
  try { helperParts.push(extractFunction(PAYROLL_SRC, n)); }
  catch (e) { check(`helper exists in payroll.js: ${n}`, false, e.message); helpersMissing = true; }
}
if (helpersMissing) {
  console.log(`salary-slip-print: ${results.filter((r) => !r.pass).length}/${results.length} checks failed (old code)`);
  process.exit(1);
}
const runHelpers = new Function('document', `${helperParts.join('\n')}\nreturn { _slipPrintMoney, _slipPrintNum, _slipPrintGroups, _slipPrintTotals, renderSlipPrintArea };`);
const { _slipPrintMoney, _slipPrintNum, _slipPrintGroups, _slipPrintTotals, renderSlipPrintArea } = runHelpers(fakeDocument);

// --- Pure helpers ---
check('money formats with a space: 4,500 PKR', _slipPrintMoney(4500) === '4,500 PKR', _slipPrintMoney(4500));
check('money formats zero as 0 PKR', _slipPrintMoney(0) === '0 PKR', _slipPrintMoney(0));
check('plain number formats without a unit: 57,000', _slipPrintNum(57000) === '57,000', _slipPrintNum(57000));

// --- Category grouping ---
const tLong = _slipPrintTotals(LONG);
const groupsLong = _slipPrintGroups(LONG, tLong);
check('long groups: exactly 3 category lines', groupsLong.length === 3, JSON.stringify(groupsLong));
check('long groups: 2 Tafseer x 4,500 = 9,000', groupsLong[0].course === 'English Translation & Tafseer' && groupsLong[0].count === 2 && groupsLong[0].rate === 4500 && groupsLong[0].amount === 9000, JSON.stringify(groupsLong[0]));
check('long groups: 14 Tajweed x 2,400 = 33,600', groupsLong[1].course === 'Quran Reading with Tajweed' && groupsLong[1].count === 14 && groupsLong[1].rate === 2400 && groupsLong[1].amount === 33600, JSON.stringify(groupsLong[1]));
check('long groups: 6 Noorani x 2,400 = 14,400', groupsLong[2].course === 'Noorani Qaida' && groupsLong[2].count === 6 && groupsLong[2].rate === 2400 && groupsLong[2].amount === 14400, JSON.stringify(groupsLong[2]));
const groupsProrated = _slipPrintGroups(PRORATED, _slipPrintTotals(PRORATED));
check('prorated groups: 4 lines (prorated student splits out)', groupsProrated.length === 4, JSON.stringify(groupsProrated));
check('prorated groups: 13 Tajweed x 2,400 = 31,200', groupsProrated[1].count === 13 && groupsProrated[1].amount === 31200 && !groupsProrated[1].prorated, JSON.stringify(groupsProrated[1]));
check('prorated groups: 1 Tajweed x 2,127 marked Prorated', groupsProrated[2].count === 1 && groupsProrated[2].rate === 2127 && groupsProrated[2].prorated, JSON.stringify(groupsProrated[2]));
check('prorated totals: subtotal 56,727, net 56,727', _slipPrintTotals(PRORATED).studentsSubtotal === 56727 && _slipPrintTotals(PRORATED).netPayable === 56727, String(_slipPrintTotals(PRORATED).studentsSubtotal));

// --- Short slip (Gulfam, 3 students) ---
const tShort = _slipPrintTotals(SHORT);
check('short totals: subtotal 11,400', tShort.studentsSubtotal === 11400, String(tShort.studentsSubtotal));
check('short totals: basic protection tops up to the 20,000 floor', tShort.basicProtection === 8600, String(tShort.basicProtection));
check('short totals: net payable 20,000', tShort.netPayable === 20000, String(tShort.netPayable));
renderSlipPrintArea(SHORT, 'TCH-MVTUKKN0-3S3K');
const shortHtml = areaEl.innerHTML;
check('short print shows the FULL teacher ID', shortHtml.includes('TCH-MVTUKKN0-3S3K'), shortHtml.slice(0, 200));
check('short print never truncates the teacher ID', !/TCH-MVTU(?!KKN0)/.test(shortHtml));
check('short print groups Tafseer into ONE line (not one row per student)', (shortHtml.match(/English Translation (&amp;|&) Tafseer/g) || []).length === 1, `count=${(shortHtml.match(/English Translation (&amp;|&) Tafseer/g) || []).length}`);
check('short print has no per-student names', !shortHtml.includes('Sahaan') && !shortHtml.includes('Hayyan') && !shortHtml.includes('Yousef'));
check('short print has no amount collision (4,500PKR)', !shortHtml.includes('4,500PKR'));
check('short print shows spaced amounts in the net band', shortHtml.includes('20,000 PKR'));
check('short print has no modal close button', !shortHtml.includes('\u00d7') && !shortHtml.includes('closeSalarySlipModal') && !shortHtml.includes('salarySlipClose'));
check('short print has the protection row (+8,600)', shortHtml.includes('Basic Salary Protection') && shortHtml.includes('8,600'));
check('short print has TOTAL EARNINGS 20,000', shortHtml.includes('TOTAL EARNINGS') && shortHtml.includes('20,000'));
check('short print has NET SALARY RECEIVED 20,000 PKR', shortHtml.includes('NET SALARY RECEIVED'));
check('short print has Payment Method + signature lines', shortHtml.includes('Payment Method') && shortHtml.includes('Approved by') && shortHtml.includes('Accepted by'));
check('short print uses the real logo image (not the AH monogram)', shortHtml.includes('src="alhuda_logo.jpg"') && !shortHtml.includes('slip2-mark') && !shortHtml.includes('>AH<'));
check('short print uses slip3 classes (no slip2 remnants)', shortHtml.includes('slip3-sheet') && !shortHtml.includes('slip2-'));
check('short print shows "No deductions this month."', shortHtml.includes('No deductions this month.'));

// --- Long slip (22 students, category-wise) ---
check('long totals: subtotal 57,000', tLong.studentsSubtotal === 57000, String(tLong.studentsSubtotal));
check('long totals: no basic protection over the floor', tLong.basicProtection === 0, String(tLong.basicProtection));
check('long totals: net payable 57,000', tLong.netPayable === 57000, String(tLong.netPayable));
renderSlipPrintArea(LONG, 'TCH-MVTUKKN0-3S3K');
const longHtml = areaEl.innerHTML;
check('long print has NO per-student names (22 students, 3 lines)', !LONG.assigned_students.some((s) => longHtml.includes(s.student_name)));
check('long print has the 3 category amounts', longHtml.includes('9,000') && longHtml.includes('33,600') && longHtml.includes('14,400'));
check('long print has no protection row', !longHtml.includes('Basic Salary Protection'));
check('long print has TOTAL EARNINGS 57,000', longHtml.includes('TOTAL EARNINGS') && longHtml.includes('57,000'));
check('long print has NET SALARY RECEIVED 57,000 PKR', longHtml.includes('NET SALARY RECEIVED') && longHtml.includes('57,000 PKR'));
check('long print shows 22 students in the total row', />22</.test(longHtml));

// --- Prorated + fixed + deductions variants ---
renderSlipPrintArea(PRORATED, 'TCH-MVTUKKN0-3S3K');
const proratedHtml = areaEl.innerHTML;
check('prorated print marks the split line Prorated', proratedHtml.includes('Prorated'));
check('prorated print shows 2,127 and 31,200', proratedHtml.includes('2,127') && proratedHtml.includes('31,200'));
check('prorated print net is 56,727 PKR', proratedHtml.includes('56,727 PKR'));
renderSlipPrintArea(FIXED, 'TCH-MVTUKKN0-3S3K');
const fixedHtml = areaEl.innerHTML;
check('fixed print shows Fixed Monthly Salary 40,000', fixedHtml.includes('Fixed Monthly Salary') && fixedHtml.includes('40,000'));
check('fixed print net is 40,000 PKR', fixedHtml.includes('40,000 PKR'));
renderSlipPrintArea(WITH_DEDUCTIONS, 'TCH-MVTUKKN0-3S3K');
const dedHtml = areaEl.innerHTML;
check('deductions print shows Deductions + Advance Recovery rows', dedHtml.includes('Deductions') && dedHtml.includes('Advance Recovery'));
check('deductions print has no "No deductions" line when deductions exist', !dedHtml.includes('No deductions this month.'));
check('deductions print net is 20,000 - 1,500 - 2,000 + 500 = 17,000 PKR', dedHtml.includes('17,000 PKR'), dedHtml.slice(dedHtml.indexOf('NET SALARY'), dedHtml.indexOf('NET SALARY') + 80));

// --- Wiring: download / print / recalc / open (source-level) ---
const downloadSrc = extractFunction(PAYROLL_SRC, 'downloadSalarySlipPDF');
check('download uses html2pdf (not a modal screenshot)', downloadSrc.includes('html2pdf'));
check('download renders the dedicated print area (via renderSlipPrintArea)', downloadSrc.includes('renderSlipPrintArea') && downloadSrc.includes('.from(printClone)'));
check('download has zero margins so the A4 sheet is not reflowed narrower', downloadSrc.includes('margin: [0, 0, 0, 0]'), downloadSrc.slice(downloadSrc.indexOf('margin'), downloadSrc.indexOf('margin') + 40));
check('download paginates with avoid rules on slip3 blocks', downloadSrc.includes('pagebreak') && downloadSrc.includes('avoid') && downloadSrc.includes('.slip3-net') && downloadSrc.includes('.slip3-sign'));
check('download never screenshots the modal card (no direct html2canvas call, no ReceiptCard)', !downloadSrc.includes('html2canvas(') && !downloadSrc.includes('salarySlipReceiptCard'));
check('download waits for the logo image before rendering', downloadSrc.includes('querySelectorAll(\'img\')') || downloadSrc.includes('querySelectorAll("img")'));
const printSrc = extractFunction(PAYROLL_SRC, 'printSalarySlip');
check('print re-renders the print area then calls window.print', printSrc.includes('renderSlipPrintArea') && printSrc.includes('window.print'));
const recalcSrc = extractFunction(PAYROLL_SRC, 'recalculateSlipNetTotal');
check('recalculate re-renders the print area so edits reach the PDF', recalcSrc.includes('renderSlipPrintArea'));
const openSrc = extractFunction(PAYROLL_SRC, 'openSalarySlipModal');
check('open renders the print area after recalculating', openSrc.includes('renderSlipPrintArea'));
check('on-screen modal keeps editable rate inputs (behaviour unchanged)', openSrc.includes('slip-student-rate') || PAYROLL_SRC.includes('slip-student-rate'));
check('print layout never truncates the teacher ID in source', !extractFunction(PAYROLL_SRC, 'renderSlipPrintArea').includes('slice(0, 8)'));
check('no slip2 remnants anywhere in payroll.js', !PAYROLL_SRC.includes('slip2-'));
check('no slip2 remnants anywhere in index.html', !INDEX_SRC.includes('slip2-'));
check('old per-student schedule helper is gone', !PAYROLL_SRC.includes('function _slipPrintSchedule('));

// --- Academy name comes from the profile, never hardcoded ---
check('print layout reads the academy name from the profile', extractFunction(PAYROLL_SRC, 'renderSlipPrintArea').includes('academyName()'));
check('no hardcoded academy name literal remains in payroll.js', !PAYROLL_SRC.includes('Al-Huda Islamic Centre'));
globalThis.academyName = () => 'Al-Huda Islamic Centre';
renderSlipPrintArea(SHORT, 'TCH-MVTUKKN0-3S3K');
const namedHtml = areaEl.innerHTML;
check('print header uses the profile name', namedHtml.includes('AL-HUDA ISLAMIC CENTRE'));
check('print footer uses the profile name', namedHtml.includes('Generated by Al-Huda Islamic Centre'));
delete globalThis.academyName;
renderSlipPrintArea(SHORT, 'TCH-MVTUKKN0-3S3K');
check('print falls back to the approved header without the profile', areaEl.innerHTML.includes('AL-HUDA ISLAMIC CENTRE'));

// --- Print CSS in index.html ---
check('index has the dedicated print area', INDEX_SRC.includes('id="salarySlipPrintArea"'));
check('index has the dedicated print styles', INDEX_SRC.includes('id="salarySlipPrintStyles"'));
const printCss = INDEX_SRC.slice(INDEX_SRC.indexOf('id="salarySlipPrintStyles"'), INDEX_SRC.indexOf('</style>', INDEX_SRC.indexOf('id="salarySlipPrintStyles"')));
check('print CSS uses Al-Huda greens only (no grey #8ba39a)', !printCss.includes('#8ba39a') && printCss.includes('#064e3b') && printCss.includes('#047857'));
check('print CSS resets the global font-feature-settings leak', printCss.includes('font-feature-settings: normal !important'));
check('print CSS resets the global font-variant-numeric leak', printCss.includes('font-variant-numeric: normal !important'));
check('print CSS never uses letter-spacing: normal (html2canvas jams spaces to zero width)', !printCss.includes('letter-spacing: normal'));
check('print CSS resets letter-spacing to an explicit length (.02em) on the print area', printCss.includes('letter-spacing: .02em !important'));
check('print CSS sets an explicit font-family on the sheet', printCss.includes('font-family: Calibri'));
check('print CSS keeps rows/net/sign/head/emp from splitting', printCss.includes('break-inside: avoid'));
check('@page is A4 with zero margins (sheet is exactly A4-wide)', printCss.includes('@page') && printCss.includes('size: A4') && printCss.includes('margin: 0'));
check('@media print hides everything except the print area', printCss.includes('@media print') && printCss.includes('body > *:not(#salarySlipPrintArea)') && printCss.includes('display: none !important'));

const failed = results.filter((r) => !r.pass).length;
console.log(`salary-slip-print: ${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
