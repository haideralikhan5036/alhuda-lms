// Annotated Lesson Pages — Teacher annotation Save flow.
// 2026-12-28: the marking tools were replaced with the owner-supplied
// LMS Annotations package (js/annotations.js, exact code). Marks now
// live as a full-screen PNG per page in localStorage
// ("ann-editor-<pageKey>") with glue meta (marked state, fingerprint,
// alignment rectangle) in teacher.html. The SAVE backend is unchanged:
// "Save Pages" flattens every marked page of the current book
// (original + markings at natural size), uploads each via
// LessonHistory.uploadLessonImageOrThrow (WebP q0.85, PNG-capability
// fallback) and stages the keys in ANNOTATION_SAVED with a
// student/class context snapshot — the end-class save does the
// attaching. Pins: 1-page and 3-page saves with correct
// para/page/orig_page; no duplicate uploads on repeated clicks or
// click-spam; re-marking supersedes (even a same-length change); a
// failed upload stays dirty and only it retries; NO context => no
// upload, marks kept, plain message; claim/clear rules (close asks
// before discarding unsaved marks, staged pages survive close, a
// second session starts clean, other books' unsaved marks are pruned
// on book open); a marked page whose alignment rectangle is unknown
// is NEVER uploaded misaligned — it is skipped, named, and becomes
// saveable when opened; a blank editor PNG is not a marked page;
// text/interactive material refuses honestly.
// Everything executes the REAL teacher.html glue functions in a vm
// harness (the package itself is stubbed at its public API).
// Run from the repo root:  node test/annotated-pages-teacher-save.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (p) => fs.readFileSync(path.join(REPO_ROOT, p), 'utf8');
const TEACHER = read('teacher.html');
const LH_SRC = read('js/lesson-history.js');

const results = [];
function check(name, cond, detail = '') {
  results.push({ name, pass: !!cond });
  console.log((cond ? 'PASS' : 'FAIL') + ' | ' + name + (detail && !cond ? ' :: ' + detail : ''));
}
function extractFunction(src, name) {
  let start = src.indexOf(`function ${name}(`);
  if (start < 0) throw new Error('function not found: ' + name);
  if (src.slice(start - 6, start) === 'async ') start -= 6;
  let i = src.indexOf('{', start);
  let depth = 0;
  for (; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') { depth--; if (depth === 0) { i++; break; } }
  }
  return src.slice(start, i);
}
function extractLet(src, name) {
  const m = src.match(new RegExp(`let ${name} = [^;]+;`));
  if (!m) throw new Error('let not found: ' + name);
  return m[0];
}
function extractConst(src, name) {
  const m = src.match(new RegExp(`const ${name} = [^;]+;`));
  if (!m) throw new Error('const not found: ' + name);
  return m[0];
}

// The REAL shared module (origPageFor is exercised for real).
function loadLessonHistory() {
  const sandbox = { console, URL, FormData, fetch: async () => { throw new Error('no fetch'); } };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(LH_SRC + '\nthis.__LH = LessonHistory;', sandbox);
  return sandbox.__LH;
}
const LH = loadLessonHistory();

// Fixtures: anchored Quran (para 2 starts at original page 21).
const QURAN = {
  id: 'holy-quran-16-line', title: 'HOLY QURAN 16 LINE', category: 'quran', total_pages: 60,
  paras: [
    { para: 1, name_en: 'Alif Lam Meem', page_start: 1, page_end: 20, total_pages: 20 },
    { para: 2, name_en: 'Sayaqul', page_start: 21, page_end: 38, total_pages: 18 },
    { para: 3, name_en: 'Tilkal Rusul', page_start: 39, page_end: 60, total_pages: 22 }
  ]
};
const OTHER_BOOK = { id: 'qaida-flat', title: 'Qaida Book', category: 'qaida', total_pages: 33 };
// A marks PNG as the package stores it: full-screen (1280x800 here).
// The seed text distinguishes one marking from another; 'BLANK' is
// the transparent PNG the editor saves for a merely-visited page.
const marksPng = (seed) => 'data:image/png;base64,MARKS_' + seed;
const BLANK_PNG = 'data:image/png;base64,BLANK';
const RECT = { x: 340, y: 40, w: 600, h: 700, vw: 1280, vh: 800 };

// ---------------------------------------------------------------------------
// vm harness with a mock DOM + localStorage
// ---------------------------------------------------------------------------
function makeHarness() {
  const notifies = [];
  const uploads = [];
  const fetches = [];
  const editorCalls = [];
  let uploadImpl = async (file) => 'scoped-teacher-T1/' + Date.now() + '_' + file.name;
  let confirmAnswer = true;
  const confirmCalls = [];

  const store = new Map();
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(String(k), String(v)); },
    removeItem: (k) => { store.delete(k); },
    key: (i) => Array.from(store.keys())[i] ?? null,
    get length() { return store.size; }
  };

  const ctxCalls = [];
  let lastDrawnSrc = '';
  const ctxStub = {
    save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() { ctxCalls.push('stroke'); },
    fill() {}, strokeRect() {}, ellipse() {}, fillText() {}, clearRect() {}, setTransform() {},
    resetTransform() {}, scale() {},
    drawImage(img, ...rest) { ctxCalls.push({ drawImage: rest, src: img && img.src }); lastDrawnSrc = (img && img.src) || ''; },
    getImageData() {
      const data = new Uint8ClampedArray(48 * 48 * 4);
      if (!String(lastDrawnSrc).includes('BLANK')) data[3] = 255; // one opaque pixel = marked
      return { data };
    }
  };
  const fakeCanvas = () => ({
    width: 0, height: 0, style: {},
    getContext: () => ctxStub,
    toBlob(cb, type) { cb(new Blob(['fake-image-bytes'], { type: type || 'image/webp' })); }
  });

  function classList(initial = []) {
    const s = new Set(initial);
    return { add: (...c) => c.forEach(x => s.add(x)), remove: (...c) => c.forEach(x => s.delete(x)), contains: (c) => s.has(c) };
  }
  function el(opts = {}) {
    return Object.assign({
      value: '', disabled: false, textContent: '', innerHTML: '',
      classList: classList(opts.hidden ? ['hidden'] : []),
      style: {},
      querySelector: () => spanStub
    }, opts.props || {});
  }
  const spanStub = { textContent: 'Save Pages' };
  const els = {
    attScheduleId: el(), attStudentId: el(),
    modalTeacherAttendance: el({ hidden: true }),
    modalTeacherAdvanceClass: el({ hidden: true }),
    advStudentSelect: el(),
    btnSaveAnnotatedPages: el(),
    readerPageImg: el({ props: {
      naturalWidth: 1200, naturalHeight: 1700, clientWidth: 600, clientHeight: 850,
      getBoundingClientRect: () => ({ left: RECT.x, top: RECT.y, width: RECT.w, height: RECT.h })
    } }),
    readerImageStage: el(),
    modalDigitalBookReader: el()
  };
  els.btnSaveAnnotatedPages.querySelector = () => spanStub;

  const documentMock = {
    fullscreenElement: null,
    getElementById: (id) => els[id] || null,
    createElement: (tag) => (tag === 'canvas' ? fakeCanvas() : el()),
    addEventListener: () => {}
  };
  class FakeImage {
    constructor() { this.naturalWidth = 1200; this.naturalHeight = 1700; this.clientWidth = 600; this.clientHeight = 850; }
    set src(v) {
      this._src = v;
      if (typeof v === 'string' && v.indexOf('data:image/png') === 0) {
        this.naturalWidth = 1280; this.naturalHeight = 800; // full-screen marks PNG
      }
      if (this.onload) queueMicrotask(() => this.onload());
    }
    get src() { return this._src; }
  }
  let objectUrlSeq = 0;
  const sandbox = {
    console, setTimeout, clearTimeout, queueMicrotask, JSON, Math, Date, Promise, File, Blob, FormData, Set,
    document: documentMock,
    localStorage,
    innerWidth: 1280, innerHeight: 800,
    Image: FakeImage,
    URL: { createObjectURL: () => 'blob:fake-' + (++objectUrlSeq), revokeObjectURL: () => {} },
    fetch: async (url, opts) => { fetches.push({ url, opts }); return { ok: true, blob: async () => new Blob(['img'], { type: 'image/webp' }) }; },
    getLmsAuthHeaders: () => ({ Authorization: 'Bearer teacher-token' }),
    CURRICULUM_DATA: { getPageUrl: (bookId, page, para) => 'https://worker.test/api/storage?key=' + encodeURIComponent('course_material/' + bookId + '_para' + para + '_p' + page + '.webp') },
    lmsNotify: (msg, opts) => { notifies.push({ msg: String(msg), type: (opts && opts.type) || 'info' }); },
    lmsConfirm: async (opts) => { confirmCalls.push(opts); return confirmAnswer; },
    resetReaderZoom: () => {},
    popTeacherModalHistory: () => {},
    pushTeacherModalHistory: () => {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  const LHstub = Object.create(LH);
  LHstub.uploadLessonImageOrThrow = async (file) => { uploads.push(file); return uploadImpl(file); };
  sandbox.window.LessonHistory = LHstub;
  // The package, stubbed at its public API only.
  sandbox.window.LMSAnnotations = {
    init: (opts) => editorCalls.push(['init', opts && opts.emojiDataUrl]),
    toggle: () => editorCalls.push(['toggle']),
    open: () => editorCalls.push(['open']),
    close: () => editorCalls.push(['close']),
    isOpen: () => false,
    beforePageChange: () => editorCalls.push(['beforePageChange']),
    afterPageChange: () => editorCalls.push(['afterPageChange']),
    clearAll: () => editorCalls.push(['clearAll']),
    undo: () => editorCalls.push(['undo']),
    redo: () => editorCalls.push(['redo'])
  };

  const FN = [
    'getReaderPageKey', 'parseReaderPageKey', 'annotationFingerprint',
    'annMetaLoad', 'annMetaSave', 'annMarksPng', 'annStoredPageKeys', 'annDeletePageMarks',
    'annPngIsBlank', 'annCurrentPageRect', 'annSyncPageMarkState', 'annScanBookMarks',
    'annEditorIsOpen', 'annScheduleSync', 'annEnsureEditor', 'annSetChromeVisible',
    'annReaderOpened', 'annReaderClosed', 'annSyncReaderPageKey',
    'annotationContextSnapshot', 'annotationMarkedPageKeys', 'annotationPageIsDirty',
    'annotationDirtyPageKeys', 'clearAllAnnotationMarks', 'pruneAnnotationMarksForOtherBooks',
    'refreshAnnotationSaveButton', 'setAnnotationSaveProgress',
    'loadReaderPageImageElement', 'annLoadMarksImage', 'buildAnnotatedPageCanvas',
    'annotatedCanvasToBlob', 'annPageAlignmentKnown', 'annPageAspectOk',
    'saveAnnotatedPages', 'saveAnnotatedPagesInner', 'closeDigitalBookReader', 'performCloseDigitalBookReader'
  ];
  const code = [
    extractLet(TEACHER, 'CURRENT_READER_BOOK'), extractLet(TEACHER, 'CURRENT_READER_PAGE'),
    extractLet(TEACHER, 'CURRENT_READER_PARA'), extractLet(TEACHER, 'TODAY_CLASSES'),
    extractLet(TEACHER, 'ANNOTATION_SAVED'), extractLet(TEACHER, 'ANNOTATION_SAVE_IN_FLIGHT'),
    extractLet(TEACHER, 'ANNOTATION_SAVE_FAILED'), extractLet(TEACHER, 'ANNOTATION_STAGING_SEQ'),
    extractLet(TEACHER, 'ANN_EDITOR_READY'), extractLet(TEACHER, 'ANN_CURRENT_PAGE_KEY'),
    extractLet(TEACHER, 'ANN_SCAN_PROMISE'), extractLet(TEACHER, 'ANN_BLANK_CACHE'),
    extractLet(TEACHER, 'ANN_SYNC_TIMERS'),
    extractConst(TEACHER, 'ANN_META_KEY'), extractConst(TEACHER, 'ANN_MARKS_PREFIX'),
    ...FN.map(n => extractFunction(TEACHER, n))
  ].join('\n');
  vm.runInContext(code + '\nthis.__api = { saveAnnotatedPages, closeDigitalBookReader, annotationContextSnapshot, annotationMarkedPageKeys, annotationDirtyPageKeys, annotationPageIsDirty, buildAnnotatedPageCanvas, pruneAnnotationMarksForOtherBooks, parseReaderPageKey, annSyncPageMarkState, annScanBookMarks, annReaderOpened, annSyncReaderPageKey, annMetaLoad };', sandbox);

  return {
    sandbox, els, spanStub, notifies, uploads, fetches, confirmCalls, ctxCalls, editorCalls, store,
    api: sandbox.__api,
    setUploadImpl: (fn) => { uploadImpl = fn; },
    setConfirmAnswer: (v) => { confirmAnswer = v; },
    run: (codeStr) => vm.runInContext(codeStr, sandbox)
  };
}
const key = (para, page, bookId = 'holy-quran-16-line') => `${bookId}_para${para}_p${page}`;
function openAttendanceCtx(h, sched = 'SCH-1', stu = 'STU-1') {
  h.els.attScheduleId.value = sched;
  h.els.attStudentId.value = stu;
  h.els.modalTeacherAttendance.classList.remove('hidden');
}
function setupReader(h, para = 2, page = 5) {
  h.run(`CURRENT_READER_BOOK = ${JSON.stringify(QURAN)}; CURRENT_READER_PARA = ${para}; CURRENT_READER_PAGE = ${page}; ANN_CURRENT_PAGE_KEY = ${JSON.stringify(key(para, page))};`);
}
// Seed one marked page exactly as the package + glue leave it: marks
// PNG in localStorage, alignment rectangle in glue meta, then let the
// REAL sync code derive marked state + fingerprint.
async function seedMarks(h, pageKey, seed, opts = {}) {
  h.store.set('ann-editor-' + pageKey, opts.blank ? BLANK_PNG : marksPng(seed));
  if (opts.rect !== false) {
    const meta = JSON.parse(h.store.get('lms-teacher-ann-meta-v1') || '{}');
    meta[pageKey] = Object.assign({}, meta[pageKey], { rect: RECT });
    h.store.set('lms-teacher-ann-meta-v1', JSON.stringify(meta));
  }
  await h.api.annSyncPageMarkState(pageKey, {});
}
const marksOf = (h, pageKey) => h.store.get('ann-editor-' + pageKey);

// ===========================================================================
// A) Structure — download is gone, Save Pages is wired, old engine gone
// ===========================================================================
{
  check('structure: Save Pages button wired to saveAnnotatedPages()',
    TEACHER.includes('id="btnSaveAnnotatedPages" onclick="saveAnnotatedPages()"') && TEACHER.includes('Save Pages'));
  check('structure: downloadAnnotatedPage fully removed', !TEACHER.includes('downloadAnnotatedPage'));
  // The glue must contain no download sink at all. (An unrelated
  // toDataURL exists elsewhere in teacher.html — the salary voucher's
  // html2canvas -> jsPDF export — and is out of scope.)
  const glueBlock = TEACHER.slice(TEACHER.indexOf('ANNOTATION EDITOR (2026-12-28 replacement)'), TEACHER.indexOf('Keyboard & Wheel controls'));
  check('structure: no download sink inside the annotation glue',
    !/\.download\s*=/.test(TEACHER) && !glueBlock.includes('toDataURL') && !glueBlock.includes('.download'));
  check('structure: old editor engine fully removed',
    !TEACHER.includes('ANNOTATION_STORE') && !TEACHER.includes('readerAnnotationToolbar') &&
    !TEACHER.includes('readerAnnotationCanvas') && !TEACHER.includes('toggleReaderWhiteboard'));
  check('structure: package files loaded, emoji catalogue wired',
    TEACHER.includes('<script src="js/annotations.js"></script>') &&
    TEACHER.includes('<link rel="stylesheet" href="css/annotations.css">') &&
    TEACHER.includes("emojiDataUrl: 'emoji-data.json'"));
}

// ===========================================================================
// B) One page, saved from the lesson form's context
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'one');
  await h.api.saveAnnotatedPages();
  const saved = h.run(`ANNOTATION_SAVED[${JSON.stringify(key(2, 5))}]`);
  check('save-1: exactly one upload', h.uploads.length === 1, 'uploads=' + h.uploads.length);
  check('save-1: upload is a WebP File naming book/para/ORIGINAL page',
    h.uploads[0] instanceof File && h.uploads[0].type === 'image/webp' && /annotated_holy-quran-16-line_para2_page25_s[0-9a-z]+\.webp/.test(h.uploads[0].name), h.uploads[0] && h.uploads[0].name);
  check('save-1: staged entry carries key/para/page/orig_page/context',
    !!saved && saved.key.indexOf('scoped-teacher-T1/') === 0 && saved.para === 2 && saved.page === 5 && saved.origPage === 25 &&
    saved.context.scheduleId === 'SCH-1' && saved.context.studentId === 'STU-1' && saved.context.source === 'attendance',
    JSON.stringify(saved));
  const okMsg = h.notifies.find(n => n.type !== 'error');
  check('save-1: success copy is honest (attaches when the lesson is saved, not now)',
    !!okMsg && okMsg.msg.includes('will attach') && okMsg.msg.includes('when you save the lesson'), okMsg && okMsg.msg);
  check('save-1: page no longer dirty, marks kept on the page',
    !!marksOf(h, key(2, 5)) && !h.api.annotationPageIsDirty(key(2, 5)));

  // D) repeated click with no changes uploads nothing again
  await h.api.saveAnnotatedPages();
  check('save-again: repeated click creates no duplicate upload', h.uploads.length === 1, 'uploads=' + h.uploads.length);
}

// ===========================================================================
// C) Three pages across paras — order, per-page identity, auth fetch
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(3, 1), 'three');
  await seedMarks(h, key(2, 6), 'four');
  await seedMarks(h, key(2, 5), 'five');
  await h.api.saveAnnotatedPages();
  check('save-3: three uploads', h.uploads.length === 3, 'uploads=' + h.uploads.length);
  check('save-3: uploads ordered by (para, page)',
    h.uploads.map(f => f.name).join(' ').includes('para2_page25') &&
    h.uploads[0].name.includes('para2_page25') && h.uploads[1].name.includes('para2_page26') && h.uploads[2].name.includes('para3_page39'),
    h.uploads.map(f => f.name).join(','));
  const e3 = h.run(`ANNOTATION_SAVED[${JSON.stringify(key(3, 1))}]`);
  check('save-3: para 3 page 1 staged with its own original page (39)', !!e3 && e3.para === 3 && e3.page === 1 && e3.origPage === 39, JSON.stringify(e3));
  check('save-3: non-current pages were auth-fetched as storage pages',
    h.fetches.length === 2 && h.fetches.every(f => f.opts && f.opts.headers && f.opts.headers.Authorization === 'Bearer teacher-token'),
    'fetches=' + h.fetches.length);
  check('save-3: all pages clean after save', h.api.annotationDirtyPageKeys().length === 0);

  // E) re-mark: same-length PNG, different marks -> dirty again, supersedes
  await seedMarks(h, key(2, 6), 'nine'); // same seed length as 'four'
  check('remark: same-length change is dirty (fingerprint, not size)', h.api.annotationPageIsDirty(key(2, 6)) === true);
  const oldKey = h.run(`ANNOTATION_SAVED[${JSON.stringify(key(2, 6))}].key`);
  await h.api.saveAnnotatedPages();
  const newKey = h.run(`ANNOTATION_SAVED[${JSON.stringify(key(2, 6))}].key`);
  check('remark: only the re-marked page re-uploads', h.uploads.length === 4, 'uploads=' + h.uploads.length);
  check('remark: staged key superseded, never duplicated', newKey !== oldKey && h.api.annotationDirtyPageKeys().length === 0);
}

// ===========================================================================
// F) Failure + retry: failed page stays dirty, retry uploads only it
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'one');
  await seedMarks(h, key(2, 6), 'two');
  await seedMarks(h, key(2, 7), 'three');
  let failPage26 = true;
  h.setUploadImpl(async (file) => {
    if (failPage26 && file.name.includes('page26')) throw new Error('network down');
    return 'scoped-teacher-T1/' + Date.now() + '_' + file.name;
  });
  await h.api.saveAnnotatedPages();
  check('retry: two of three pages staged', h.run(`Object.keys(ANNOTATION_SAVED).length`) === 2);
  check('retry: failed page stays dirty, saved pages stay clean',
    h.api.annotationPageIsDirty(key(2, 6)) === true && h.api.annotationPageIsDirty(key(2, 5)) === false);
  const errMsg = h.notifies.find(n => n.type === 'error');
  check('retry: failure copy names the retry and keeps the marks',
    !!errMsg && errMsg.msg.includes('Retry Save') && errMsg.msg.includes('still on the pages'), errMsg && errMsg.msg);
  check('retry: button flips to Retry Save', h.spanStub.textContent === 'Retry Save', h.spanStub.textContent);
  failPage26 = false;
  await h.api.saveAnnotatedPages();
  check('retry: second attempt uploads ONLY the failed page', h.uploads.length === 4, 'uploads=' + h.uploads.length);
  check('retry: all pages staged after retry, button back to Save Pages',
    h.run(`Object.keys(ANNOTATION_SAVED).length`) === 3 && h.spanStub.textContent === 'Save Pages');
}

// ===========================================================================
// G/H) Context rules — refusal without identity, Running-class inference
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  await seedMarks(h, key(2, 5), 'one');
  await h.api.saveAnnotatedPages();
  const errMsg = h.notifies.find(n => n.type === 'error');
  check('no-context: nothing uploaded', h.uploads.length === 0);
  check('no-context: plain staff message, marks kept',
    !!errMsg && errMsg.msg.includes('can only be saved from a student') && errMsg.msg.includes('nothing was lost'),
    errMsg && errMsg.msg);
  check('no-context: markings untouched in storage', marksOf(h, key(2, 5)) === marksPng('one'));

  // Two Running classes: inference is NOT safe -> still refused.
  h.run(`TODAY_CLASSES = [
    { id: 'SCH-A', student_id: 'STU-A', log: { status: 'Running' } },
    { id: 'SCH-B', student_id: 'STU-B', log: { status: 'Running' } }
  ];`);
  check('two-running: snapshot refuses to guess', h.api.annotationContextSnapshot() === null);
  await h.api.saveAnnotatedPages();
  check('two-running: still nothing uploaded', h.uploads.length === 0);

  // Exactly one Running class: bound to it.
  h.run(`TODAY_CLASSES = [
    { id: 'SCH-A', student_id: 'STU-A', log: { status: 'Running' } },
    { id: 'SCH-B', student_id: 'STU-B', log: { status: 'Completed' } }
  ];`);
  const snap = h.api.annotationContextSnapshot();
  check('one-running: snapshot is that class', !!snap && snap.scheduleId === 'SCH-A' && snap.studentId === 'STU-A' && snap.source === 'running', JSON.stringify(snap));
  await h.api.saveAnnotatedPages();
  check('one-running: save proceeds under that context', h.uploads.length === 1);
}

// ===========================================================================
// I/J/K) Claim & clear — close rules, second-student cleanliness, prune
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  await seedMarks(h, key(2, 5), 'one');

  // Dirty marks + teacher says "Stay & Save": reader stays open, marks stay.
  h.setConfirmAnswer(false);
  await h.api.closeDigitalBookReader();
  check('close-dirty: discard was ASKED (not silent)', h.confirmCalls.length === 1);
  check('close-dirty: staying keeps reader open and marks intact',
    !h.els.modalDigitalBookReader.classList.contains('hidden') && marksOf(h, key(2, 5)) === marksPng('one'));

  // Teacher discards: marks cleared, reader closes.
  h.setConfirmAnswer(true);
  await h.api.closeDigitalBookReader();
  check('close-discard: marks cleared on discard', !marksOf(h, key(2, 5)) && h.api.annotationMarkedPageKeys('holy-quran-16-line').length === 0);
  check('close-discard: reader closed', h.els.modalDigitalBookReader.classList.contains('hidden'));

  // A second student opens the same book/page: completely clean.
  h.run(`CURRENT_READER_PARA = 2; CURRENT_READER_PAGE = 5;`);
  check('leak: second session starts with zero marks and zero dirty pages',
    h.api.annotationMarkedPageKeys('holy-quran-16-line').length === 0 && h.api.annotationDirtyPageKeys().length === 0);
}
{
  // Saved pages survive the close (staged for the merge); their marks clear.
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'one');
  await h.api.saveAnnotatedPages();
  await h.api.closeDigitalBookReader();
  check('close-saved: no discard prompt for saved pages', h.confirmCalls.length === 0);
  check('close-saved: staged entry survives for the end-class merge', !!h.run(`ANNOTATION_SAVED[${JSON.stringify(key(2, 5))}]`));
  check('close-saved: on-screen marks cleared for the next session', !marksOf(h, key(2, 5)));
}
{
  // Book change: other books' unsaved marks pruned, staged entries kept.
  const h = makeHarness();
  setupReader(h, 2, 5);
  await seedMarks(h, key(2, 5), 'one');
  await seedMarks(h, key(1, 3, 'qaida-flat'), 'two');
  h.run(`ANNOTATION_SAVED[${JSON.stringify(key(1, 3, 'qaida-flat'))}] = { key: 'scoped-teacher-T1/x.webp', bookId: 'qaida-flat', para: 1, page: 3, origPage: null, actionCount: 1, fingerprint: 'x', context: { scheduleId: 'SCH-9', studentId: 'STU-9', source: 'attendance' } };`);
  h.api.pruneAnnotationMarksForOtherBooks('holy-quran-16-line');
  check('prune: other book unsaved marks dropped on book open', !marksOf(h, key(1, 3, 'qaida-flat')));
  check('prune: current book marks kept', marksOf(h, key(2, 5)) === marksPng('one'));
  check('prune: other book STAGED entry kept for its own merge', !!h.run(`ANNOTATION_SAVED[${JSON.stringify(key(1, 3, 'qaida-flat'))}]`));
}

// ===========================================================================
// L/M) Composite crop + click-spam guard
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  await seedMarks(h, key(2, 5), 'one');
  const canvas = await h.api.buildAnnotatedPageCanvas(QURAN, 2, 5, key(2, 5));
  check('composite: natural size of the page image', canvas.width === 1200 && canvas.height === 1700, canvas.width + 'x' + canvas.height);
  const draws = h.ctxCalls.filter(c => c && c.drawImage);
  const crop = draws.length > 1 ? draws[draws.length - 1].drawImage : [];
  const base = draws.length > 1 ? draws[draws.length - 2].drawImage : [];
  check('composite: base image drawn, then marks cropped to the recorded page rect',
    base[0] === 0 && base[1] === 0 && base[2] === 1200 && base[3] === 1700 &&
    crop[0] === RECT.x && crop[1] === RECT.y && crop[2] === RECT.w && crop[3] === RECT.h &&
    crop[4] === 0 && crop[5] === 0 && crop[6] === 1200 && crop[7] === 1700,
    JSON.stringify({ base, crop }));
}
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'one');
  let release;
  h.setUploadImpl(() => new Promise(res => { release = () => res('scoped-teacher-T1/slow.webp'); }));
  const p1 = h.api.saveAnnotatedPages();
  const p2 = h.api.saveAnnotatedPages(); // spam click while in flight
  await new Promise(r => setTimeout(r, 30)); // let the first save reach the uploader
  release();
  await Promise.all([p1, p2]);
  check('spam: concurrent Save clicks upload once', h.uploads.length === 1, 'uploads=' + h.uploads.length);
}

// ===========================================================================
// N) Alignment honesty — unknown rectangle is skipped, named, recoverable
// ===========================================================================
{
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'one');                    // aligned, current
  await seedMarks(h, key(2, 6), 'two', { rect: false });   // marked, alignment unknown
  await h.api.saveAnnotatedPages();
  check('unaligned: only the aligned page uploads', h.uploads.length === 1, 'uploads=' + h.uploads.length);
  const note = h.notifies.map(n => n.msg).join('\n');
  check('unaligned: skipped page is named with the remedy',
    note.includes('Para 2 Page 6') && note.includes('press Save Pages there'), note);
  check('unaligned: skipped page stays dirty with marks kept',
    h.api.annotationPageIsDirty(key(2, 6)) === true && marksOf(h, key(2, 6)) === marksPng('two'));

  // Teacher opens that page and presses Save Pages there: the
  // rectangle is recorded while viewing, and the page saves.
  h.run(`CURRENT_READER_PARA = 2; CURRENT_READER_PAGE = 6; ANN_CURRENT_PAGE_KEY = ${JSON.stringify(key(2, 6))};`);
  await h.api.saveAnnotatedPages();
  check('unaligned: opening the page and saving there uploads it', h.uploads.length === 2, 'uploads=' + h.uploads.length);
  check('unaligned: page clean after the remedy save', h.api.annotationDirtyPageKeys().length === 0);
}
{
  // A blank editor PNG (page merely visited) is not a marked page.
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'x', { blank: true });
  await h.api.saveAnnotatedPages();
  check('blank: blank marks PNG uploads nothing', h.uploads.length === 0);
  check('blank: honest no-annotations message',
    h.notifies.some(n => n.msg.includes('no annotations on any page')), JSON.stringify(h.notifies));
}
{
  // Text/interactive material has no page images to attach to.
  const h = makeHarness();
  setupReader(h, 2, 5);
  openAttendanceCtx(h);
  await seedMarks(h, key(2, 5), 'one');
  h.run(`CURRENT_READER_BOOK = Object.assign({}, CURRENT_READER_BOOK, { is_text_viewer: true });`);
  await h.api.saveAnnotatedPages();
  check('text-book: nothing uploaded', h.uploads.length === 0);
  check('text-book: honest refusal, marks kept',
    h.notifies.some(n => n.type === 'error' && n.msg.includes('no page images')) && marksOf(h, key(2, 5)) === marksPng('one'));
}

const failed = results.filter(r => !r.pass);
console.log('annotated-pages-teacher-save: ' + (results.length - failed.length) + '/' + results.length + ' passed');
if (failed.length) process.exit(1);
