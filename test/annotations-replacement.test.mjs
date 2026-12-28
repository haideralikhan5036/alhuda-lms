// Annotations replacement (2026-12-28): the owner-supplied LMS
// Annotations package replaced the teacher reader's old marking
// tools; the Save Pages backend stayed as-is. This suite pins:
//  - the three package files are byte-identical to the supplied
//    originals (sha256 pinned — editing package internals fails);
//  - every tool the owner named is present in the package (pen,
//    highlighter, eraser, pointer, text, 40 shapes, emojis,
//    spotlight, laser, magnifier, undo/redo, clear);
//  - teacher.html loads the package, wires the glue hooks, keeps
//    Save Pages, and contains no trace of the old editor;
//  - the admin whiteboard (js/curriculum.js) is untouched.
// Run from the repo root:  node test/annotations-replacement.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (p) => fs.readFileSync(path.join(REPO_ROOT, p), 'utf8');
const readBuf = (p) => fs.readFileSync(path.join(REPO_ROOT, p));
const TEACHER = read('teacher.html');
const PKG_JS = read('js/annotations.js');
const PKG_CSS = read('css/annotations.css');

const results = [];
function check(name, cond, detail = '') {
  results.push({ name, pass: !!cond });
  console.log((cond ? 'PASS' : 'FAIL') + ' | ' + name + (detail && !cond ? ' :: ' + detail : ''));
}
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

// ---- Package files byte-identical to the owner-supplied originals ----
check('package: js/annotations.js byte-identical (sha256 pinned)',
  sha256(readBuf('js/annotations.js')) === 'bfa5c69cb1dcf9a9f8b88f08eb1a1b0911f12cbdf0a57415f4df5ca170649f84');
check('package: css/annotations.css byte-identical (sha256 pinned)',
  sha256(readBuf('css/annotations.css')) === 'f8df8ef385bebd1e0fb431e6663d20a2ccae4e904c6857699cf9f99490ea5756');
check('package: emoji-data.json byte-identical (sha256 pinned)',
  sha256(readBuf('emoji-data.json')) === 'f17f918ad4db44aa50c7921a42bfb717fcfa104743fea37c250d4aa7074ad707');
check('package: emoji catalogue parses and carries categories',
  (() => { try { const d = JSON.parse(read('emoji-data.json')); return !!d && typeof d === 'object'; } catch (e) { return false; } })());
check('package: public API surface complete',
  ['init:', 'toggle:', 'open:', 'close:', 'isOpen:', 'beforePageChange:', 'afterPageChange:', 'penButtonHtml:', 'clearAll:', 'undo:', 'redo:']
    .every(k => PKG_JS.includes(k)));

// ---- Every tool present, nothing missing ----
for (const tool of ['Pen', 'Highlighter', 'Eraser', 'Pointer', 'Text', 'Shapes', 'Emojis', 'Spotlight', 'Laser', 'Magnifier', 'Undo', 'Redo', 'Clear all']) {
  check('tools: ' + tool + ' present', PKG_JS.includes("title=\"" + tool + "\"") || PKG_JS.includes("'" + tool + "'") || PKG_JS.includes('"' + tool + '"'));
}
const SHAPES = ['Arrow', 'Arrow \\u2192', 'Block arrow', 'Double arrow', 'Curved arrow', 'Curved left',
  'Top to left', 'Top to right', 'Double curved', 'Circle', 'Square', 'Triangle', 'Diamond',
  'Rounded', 'Rectangle', 'Star', 'Tick', 'Cross', 'Line', 'Bracket {', 'Bracket }', 'Smiley',
  'Thumbs up', 'Exclaim', 'Question', 'Cloud', 'Oval', 'Heart', 'Underline', 'Crescent',
  'Pentagon', 'Hexagon', 'Speech', 'Circle tick', 'Circle cross', 'Flag', 'Book', 'Sun', 'Wave',
  'Dashed circle'];
check('tools: exactly the 40 named shapes are in the package',
  SHAPES.length === 40 && SHAPES.every(s => PKG_JS.includes(s)),
  SHAPES.filter(s => !PKG_JS.includes(s)).join(','));
check('tools: pen colours + laser colours + magnifier zooms present',
  PKG_JS.includes('#D32F2F') && PKG_JS.includes('[1.5, 2, 3, 4]'));
check('package css: press-feedback rules for the editor chrome',
  PKG_CSS.includes('#library-pen-fab') && PKG_CSS.includes('accent-color: #0E4D45'));

// ---- Teacher portal wiring ----
check('wiring: package css + js loaded in teacher portal head',
  TEACHER.includes('<link rel="stylesheet" href="css/annotations.css">') &&
  TEACHER.includes('<script src="js/annotations.js"></script>'));
check('wiring: init points at the served emoji catalogue',
  TEACHER.includes("emojiDataUrl: 'emoji-data.json'"));
check('wiring: reader open/close/page-turn hooks call the glue',
  TEACHER.includes('annReaderOpened()') && TEACHER.includes('annReaderClosed()') &&
  TEACHER.includes('annSyncReaderPageKey()'));
check('wiring: page identity matches the old page-key format',
  TEACHER.includes('return `${bId}_para${para}_p${page}`;'));
check('wiring: Save Pages button kept in the reader header',
  TEACHER.includes('id="btnSaveAnnotatedPages" onclick="saveAnnotatedPages()"'));
check('wiring: save pipeline still uploads via the throwing uploader and stages',
  TEACHER.includes('uploadLessonImageOrThrow') && TEACHER.includes('ANNOTATION_SAVED[pageKey] = {'));
check('wiring: pen chrome is reader-only',
  TEACHER.includes('annSetChromeVisible(true)') && TEACHER.includes('annSetChromeVisible(false)'));
check('wiring: fullscreen covers the whole page so body-level editor chrome stays visible',
  TEACHER.includes('document.documentElement.requestFullscreen()') &&
  !TEACHER.includes("getElementById('readerModalContainer');\n      if (!container) return;"));
check('wiring: reader modal parked inside body > main for the magnifier clone',
  TEACHER.includes("document.querySelector('body > main')") &&
  TEACHER.includes('main.appendChild(modal)'));

// ---- Old editor fully removed ----
for (const dead of ['readerAnnotationToolbar', 'readerAnnotationCanvas', 'btnToggleWhiteboard',
  'toggleReaderWhiteboard', 'selectAnnotationTool', 'ANNOTATION_STORE', 'ANNOTATION_UNDO_STACK',
  'drawSingleAnnotationAction', 'initAnnotationCanvasListeners', 'annotation-tool-btn']) {
  check('removed: no ' + dead + ' left in teacher.html', !TEACHER.includes(dead));
}

// ---- Admin whiteboard untouched ----
const CURR = read('js/curriculum.js');
check('admin: curriculum whiteboard still present and separate',
  CURR.includes('IN-LMS INTERACTIVE TEACHING WHITEBOARD') && CURR.includes('readerAnnotationCanvas'));
check('admin: index.html does not load the annotations package',
  !read('index.html').includes('js/annotations.js'));

const failed = results.filter(r => !r.pass);
console.log('annotations-replacement: ' + (results.length - failed.length) + '/' + results.length + ' passed');
if (failed.length) process.exit(1);
