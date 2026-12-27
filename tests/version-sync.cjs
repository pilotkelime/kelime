// index.html APPV ile sw.js önbellek adı aynı numara olmalı (yoksa telefonlar güncellemeyi almaz).
const fs=require('fs'),assert=require('assert');
const a=/APPV=(\d+)/.exec(fs.readFileSync(__dirname+'/../index.html','utf8')),c=/kelime-v(\d+)/.exec(fs.readFileSync(__dirname+'/../sw.js','utf8'));
assert(a&&c,'sürüm bulunamadı');assert.equal(a[1],c[1],'APPV='+a[1]+' ama sw.js kelime-v'+c[1]);// v1050: hiçbir yayın dosyasında çakışma işareti kalmamalı
{const p=require('path'),R=p.join(__dirname,'..'),bad=[];for(const d of['.','docs','agent-notes','tests','tools'])for(const f of fs.readdirSync(p.join(R,d)))if(/\.(js|cjs|mjs|css|html|md|sh|py)$/.test(f)&&/^(<{7} |>{7} |={7}$)/m.test(fs.readFileSync(p.join(R,d,f),'utf8')))bad.push(d+'/'+f);assert.deepEqual(bad,[],'çakışma işareti kaldı: '+bad)}
console.log('version-sync ok',a[1]);
