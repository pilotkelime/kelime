const fs = require('fs');
const assert = require('assert');

const home = fs.readFileSync('home.js', 'utf8');
const css = fs.readFileSync('lexora-theme.css', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');

assert.match(home, /lx-ring-symbol/);
assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(css, /grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
assert.match(css, /#nav\{display:grid!important;grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\) 64px/);
assert.match(css, /body:has\(#sh2 \.lesson-words-sheet\) \.vside/);
assert.match(html, /const APPV=343\b/);
assert.match(sw, /kelime-v343/);
console.log('layout-symmetry-v343: ok');
