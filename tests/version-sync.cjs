// index.html APPV ile sw.js önbellek adı aynı numara olmalı (yoksa telefonlar güncellemeyi almaz).
const fs=require('fs'),assert=require('assert');
const a=/APPV=(\d+)/.exec(fs.readFileSync(__dirname+'/../index.html','utf8')),c=/kelime-v(\d+)/.exec(fs.readFileSync(__dirname+'/../sw.js','utf8'));
assert(a&&c,'sürüm bulunamadı');assert.equal(a[1],c[1],'APPV='+a[1]+' ama sw.js kelime-v'+c[1]);console.log('version-sync ok',a[1]);
