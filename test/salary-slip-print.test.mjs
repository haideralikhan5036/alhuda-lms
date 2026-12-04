// Salary slip print/PDF layout (2026-12-04 redesign).
// Executes the REAL print helpers (extracted by name) from js/payroll.js
// against a fake DOM, plus source-level checks on js/payroll.js and
// index.html. Every check below FAILS on the pre-fix code: the helpers do
// not exist there (extraction throws), the old downloadSalarySlipPDF
// screenshotted the scrollable modal with html2canvas (cut off / squashed
// onto one page), and #salarySlipPrintArea does not exist.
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

// Gulfam Khan, December 2026 (same figures as the approved mockup v2).
function student(i, name, course, base, inc, final) {
  return {
    index: i, student_id: `STU-${100 + i}`, student_name: name,
    course_label: course,
    schedule_text: '1 Slot \u2022 5 Days/ Week (31 / 31 Days (Full Month))',
    proration_label: '31 / 31 Days (Full Month)',
    is_prorated: false, base_rate: base, increment: inc,
    final_rate: final, joining_date: '2026-12-01'
  };
}
function slip(students) {
  return {
    teacher_id: 'TCH-MVTUKKN0-3S3K', teacher_name: 'Gulfam Khan',
    month: 'December 2026', joining_date: '2025-11-25',
    seniority_increment: 200, floor_amount: 20000,
    bonus: 0, deduction: 0, remarks: '',
    advance_deducted: 0, cover_out: 0, cover_in: 0,
    status: 'Processing', frozen: false,
    assigned_students: students
  };
}
const SHORT = slip([
  student(1, 'Sahaan', 'English Translation & Tafseer', 4500, 0, 4500),
  student(2, 'Hayyan', 'English Translation & Tafseer', 4500, 0, 4500),
  student(3, 'Yousef swedan', 'Quran Reading with Tajweed', 2200, 200, 2400)
]);
const LONG_NAMES = ['Sahaan', 'Hayyan', 'Yousef swedan', 'Arham', 'Bilal', 'Zoya', 'Umar', 'Hassan', 'Ayesha', 'Fatima', 'Ali', 'Sara', 'Yousef swedan', 'Arham maqsuood', 'Anfal', 'Affan mulla', 'Nuru', 'Issa', 'Hayyan', 'Sahaan', 'Naell', 'Muwahid'];
const LONG = slip(LONG_NAMES.map((n, i) => student(i + 1, n, 'Quran Reading with Tajweed', 2200, 200, i < 2 ? 4500 : 2400)));
// LONG subtotal: 2 x 4,500 + 20 x 2,400 = 57,000 (over the 20,000 floor).

// --- Extract the REAL print helpers and run them against the fake DOM ---
const helperSrc = ['_slipPrintMoney', '_slipPrintSchedule', '_slipPrintTotals', 'renderSlipPrintArea']
  .map((n) => extractFunction(PAYROLL_SRC, n)).join('\n');
const runHelpers = new Function('document', `${helperSrc}\nreturn { _slipPrintMoney, _slipPrintSchedule, _slipPrintTotals, renderSlipPrintArea };`);
const { _slipPrintMoney, _slipPrintSchedule, _slipPrintTotals, renderSlipPrintArea } = runHelpers(fakeDocument);

// --- Pure helpers ---
check('money formats with a space: 4,500 PKR', _slipPrintMoney(4500) === '4,500 PKR', _slipPrintMoney(4500));
check('money formats zero as 0 PKR', _slipPrintMoney(0) === '0 PKR', _slipPrintMoney(0));
const sch = _slipPrintSchedule({ schedule_text: '1 Slot \u2022 5 Days/ Week (31 / 31 Days (Full Month))', proration_label: '31 / 31 Days (Full Month)' });
check('schedule strips the nested-paren proration label', sch.sched === '1 Slot \u2022 5 Days/ Week', JSON.stringify(sch));
check('schedule keeps the label for the sub-line', sch.label === '31 / 31 Days (Full Month)', JSON.stringify(sch));
const schPlain = _slipPrintSchedule({ schedule_text: '2 Slots \u2022 3 Days/ Week', proration_label: '' });
check('schedule without a label is unchanged', schPlain.sched === '2 Slots \u2022 3 Days/ Week' && schPlain.label === '', JSON.stringify(schPlain));

// --- Short slip (Gulfam, 3 students) ---
const tShort = _slipPrintTotals(SHORT);
check('short totals: subtotal 11,400', tShort.studentsSubtotal === 11400, String(tShort.studentsSubtotal));
check('short totals: basic protection tops up to the 20,000 floor', tShort.basicProtection === 8600, String(tShort.basicProtection));
check('short totals: net payable 20,000', tShort.netPayable === 20000, String(tShort.netPayable));
renderSlipPrintArea(SHORT, 'TCH-MVTUKKN0-3S3K');
const shortHtml = areaEl.innerHTML;
check('short print shows the FULL teacher ID', shortHtml.includes('TCH-MVTUKKN0-3S3K'), shortHtml.slice(0, 200));
check('short print never truncates the teacher ID', !/TCH-MVTU(?!KKN0)/.test(shortHtml));
check('short print shows the proration label exactly once per student', (shortHtml.match(/31 \/ 31 Days \(Full Month\)/g) || []).length === 3, `count=${(shortHtml.match(/31 \/ 31 Days \(Full Month\)/g) || []).length}`);
check('short print has no amount collision (4,500PKR)', !shortHtml.includes('4,500PKR'));
check('short print shows spaced amounts', shortHtml.includes('4,500 PKR') && shortHtml.includes('2,400 PKR'));
check('short print has no modal close button', !shortHtml.includes('\u00d7') && !shortHtml.includes('closeSalarySlipModal') && !shortHtml.includes('salarySlipClose'));
check('short print has the protection row (+8,600)', shortHtml.includes('Basic Salary Protection') && shortHtml.includes('8,600 PKR'));
check('short print has TOTAL EARNINGS 20,000 PKR', shortHtml.includes('TOTAL EARNINGS') && shortHtml.includes('20,000 PKR'));
check('short print has NET SALARY RECEIVED 20,000 PKR', shortHtml.includes('NET SALARY RECEIVED'));
check('short print has Payment Method + signature lines', shortHtml.includes('Payment Method') && shortHtml.includes('Approved by') && shortHtml.includes('Accepted by'));
check('short print uses the Al-Huda greens (no grey)', shortHtml.includes('#064e3b') && shortHtml.includes('#047857') && !shortHtml.includes('#8ba39a'));

// --- Long slip (22 students) ---
const tLong = _slipPrintTotals(LONG);
check('long totals: subtotal 57,000', tLong.studentsSubtotal === 57000, String(tLong.studentsSubtotal));
check('long totals: no basic protection over the floor', tLong.basicProtection === 0, String(tLong.basicProtection));
check('long totals: net payable 57,000', tLong.netPayable === 57000, String(tLong.netPayable));
renderSlipPrintArea(LONG, 'TCH-MVTUKKN0-3S3K');
const longHtml = areaEl.innerHTML;
check('long print lists all 22 students', LONG_NAMES.every((n) => longHtml.includes(n)));
check('long print shows the proration label exactly once per student', (longHtml.match(/31 \/ 31 Days \(Full Month\)/g) || []).length === 22, `count=${(longHtml.match(/31 \/ 31 Days \(Full Month\)/g) || []).length}`);
check('long print has no protection row', !longHtml.includes('Basic Salary Protection'));
check('long print has TOTAL EARNINGS 57,000 PKR', longHtml.includes('TOTAL EARNINGS') && longHtml.includes('57,000 PKR'));
check('long print has NET SALARY RECEIVED 57,000 PKR', longHtml.includes('NET SALARY RECEIVED') && longHtml.includes('57,000 PKR'));

// --- Wiring: download / print / recalc / open (source-level) ---
const downloadSrc = extractFunction(PAYROLL_SRC, 'downloadSalarySlipPDF');
check('download uses html2pdf (not a modal screenshot)', downloadSrc.includes('html2pdf'));
check('download renders the dedicated print area (via renderSlipPrintArea)', downloadSrc.includes('renderSlipPrintArea') && downloadSrc.includes('.from(printClone)'));
check('download has zero margins so the A4 sheet is not reflowed narrower', downloadSrc.includes('margin: [0, 0, 0, 0]'), downloadSrc.slice(downloadSrc.indexOf('margin'), downloadSrc.indexOf('margin') + 40));
check('download paginates with avoid rules (rows/net/sign never split)', downloadSrc.includes('pagebreak') && downloadSrc.includes('avoid'));
check('download never screenshots the modal card (no direct html2canvas call, no ReceiptCard)', !downloadSrc.includes('html2canvas(') && !downloadSrc.includes('salarySlipReceiptCard'));
const printSrc = extractFunction(PAYROLL_SRC, 'printSalarySlip');
check('print re-renders the print area then calls window.print', printSrc.includes('renderSlipPrintArea') && printSrc.includes('window.print'));
const recalcSrc = extractFunction(PAYROLL_SRC, 'recalculateSlipNetTotal');
check('recalculate re-renders the print area so edits reach the PDF', recalcSrc.includes('renderSlipPrintArea'));
const openSrc = extractFunction(PAYROLL_SRC, 'openSalarySlipModal');
check('open renders the print area after recalculating', openSrc.includes('renderSlipPrintArea'));
check('on-screen modal keeps editable rate inputs (behaviour unchanged)', openSrc.includes('slip-student-rate') || PAYROLL_SRC.includes('slip-student-rate'));
check('print layout never truncates the teacher ID in source', !extractFunction(PAYROLL_SRC, 'renderSlipPrintArea').includes('slice(0, 8)'));

// --- Academy name comes from the profile, never hardcoded ---
check('print layout reads the academy name from the profile', extractFunction(PAYROLL_SRC, 'renderSlipPrintArea').includes('academyName()'));
check('no hardcoded academy name literal remains in payroll.js', !PAYROLL_SRC.includes('Al-Huda Islamic Centre'));
globalThis.academyName = () => 'Al-Huda Islamic Centre';
renderSlipPrintArea(SHORT, 'TCH-MVTUKKN0-3S3K');
const namedHtml = areaEl.innerHTML;
check('print masthead uses the profile name', namedHtml.includes('AL-HUDA<br>ISLAMIC CENTRE'));
check('print footer uses the profile name', namedHtml.includes('Generated by Al-Huda Islamic Centre LMS'));
delete globalThis.academyName;
renderSlipPrintArea(SHORT, 'TCH-MVTUKKN0-3S3K');
check('print falls back to the approved masthead without the profile', areaEl.innerHTML.includes('AL-HUDA<br>ISLAMIC CENTRE'));

// --- Print CSS in index.html ---
check('index has the dedicated print area', INDEX_SRC.includes('id="salarySlipPrintArea"'));
check('index has the dedicated print styles', INDEX_SRC.includes('id="salarySlipPrintStyles"'));
const printCss = INDEX_SRC.slice(INDEX_SRC.indexOf('id="salarySlipPrintStyles"'), INDEX_SRC.indexOf('</style>', INDEX_SRC.indexOf('id="salarySlipPrintStyles"')));
check('print CSS uses Al-Huda greens only (no grey #8ba39a)', !printCss.includes('#8ba39a') && printCss.includes('#064e3b') && printCss.includes('#047857'));
check('print CSS keeps rows/net/sign/masthead/footbar from splitting', printCss.includes('break-inside: avoid'));
check('@page is A4 with zero margins (sheet is exactly A4-wide)', printCss.includes('@page') && printCss.includes('size: A4') && printCss.includes('margin: 0'));
check('@media print hides everything except the print area', printCss.includes('@media print') && printCss.includes('body > *:not(#salarySlipPrintArea)') && printCss.includes('display: none !important'));

const failed = results.filter((r) => !r.pass).length;
console.log(`salary-slip-print: ${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
