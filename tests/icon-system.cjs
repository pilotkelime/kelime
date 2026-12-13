const fs = require('fs');
const assert = require('assert');

const read = (name) => fs.readFileSync(name, 'utf8');
const html = read('index.html');
const icons = read('icons.js');
const ui = ['ai.js', 'anki.js', 'home.js', 'library.js', 'lingq.js', 'playlist.js', 'study.js']
  .map(read).join('\n');

assert(html.indexOf('src="icons.js"') < html.indexOf('src="anki.js"'), 'icons.js must load before feature modules');
assert.match(html, /const APPV=341\b/);
assert.match(read('sw.js'), /kelime-v341/);
assert.doesNotMatch(ui, /🔊|🔈|🔉/, 'speaker emoji must not be used by application UI');
for (const name of ['speaker', 'play', 'pause', 'previous', 'next', 'repeat', 'translate', 'gear', 'close', 'more']) {
  assert(icons.includes(`${name}:`), `missing canonical ${name} icon`);
}
assert(!/\.vs,\.psent,\.vpage/.test(icons), 'reader controls must not be excluded from icon normalization');
assert.match(read('library.js'), /lxIcon\('speaker','solo'\)/);
assert.match(read('playlist.js'), /const ic=n=>lxIcon\(n,'solo'\)/);

console.log('icon-system: ok');
