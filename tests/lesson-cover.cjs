// Ders kapağı: og:image / Wikipedia konu resmi ve Yaz sorusu ayarı (ağ sahte)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64');
const big=require('child_process').execSync("python3 -c \"import sys,zlib,struct;w=h=80;raw=b''.join(b'\\x00'+b'\\x40\\x90\\xc0'*w for _ in range(h));c=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff);sys.stdout.buffer.write(b'\\x89PNG\\r\\n\\x1a\\n'+c(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+c(b'IDAT',zlib.compress(raw))+c(b'IEND',b''))\"",{maxBuffer:1e6});
await p.route('**/w/api.php**',r=>r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({query:{pages:{1:{index:1,thumbnail:{source:'https://upload.test/bear.png'}}}}})}));
await p.route('https://upload.test/**',r=>r.fulfill({contentType:'image/png',headers:{'access-control-allow-origin':'*'},body:Buffer.concat([big,Buffer.alloc(4000)])}));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const x={id:'tcov1',l:'en',n:'Brown bears of Alaska',t:'bear bear bear salmon river'};D.texts.push(x);const n=await pageLessonCover(x);return{n,cover:x.cover,src:x.coverSrc}});
assert(r.cover&&r.src==='wiki',JSON.stringify(r));
const bf=await p.evaluate(async()=>{D.texts.push({id:'tcov2',l:'en',n:'Old lesson about bears',t:'bears'});const y=await backfillCovers(true);return[y,D.texts.find(x=>x.id==='tcov2').cover]});assert(bf[0]>=1&&bf[1],JSON.stringify(bf));
const lt=await p.evaluate(()=>{delete D.so;const a=learnType();so().learnType='wr';return[a,learnType()]});assert.deepStrictEqual(lt,['mc','wr']);
await p.evaluate(()=>{go('rev');});await p.waitForTimeout(300);
const hdr=await p.evaluate(()=>{window.studyDeck=window.studyDeck;go('study');return document.querySelector('.study-head')?.innerText||''});
console.log('OK',r,lt,errs.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
