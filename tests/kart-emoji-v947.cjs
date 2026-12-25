// v947 KILAVUZ K10: kelimeden sonra 1–3 emoji. Uygulama hepsini temizler (soru, cümle kur, seslendirme, çeviri), denetçi eksik saymaz, kart taşmaz; yönergeler kuralı söyler; depo denetçisi 4 emojiyi ve iki anlamda aynı emojiyi reddeder.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxSozluk);
const S={en:['The old ','keeper',' climbed the narrow stairs every evening.'],de:['Der alte ','Wärter',' stieg jeden Abend die schmale Treppe hinauf.'],ru:['Старый ','смотритель',' каждый вечер поднимался по узкой лестнице.'],el:['Ο παλιός ','φύλακας',' ανέβαινε κάθε βράδυ τα στενά σκαλιά.']},E=['💂','💂🏰','💂🏰🔑','🛠️🗝️','✍️ ⚓'];
for(const l of Object.keys(S))for(const e of E)for(const theme of['light','dark']){const id=[l,e,theme].join(' ');
 const r=await p.evaluate(async([l,[a,w,z],e,theme])=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);D.lang=l;D.words={};const k=l+':'+w.toLowerCase(),ex=a+'<b>'+w+'</b> '+e+z;
  const x=D.words[k]={w,l,s:1,lv:1,tr:'bekçi',en:'guard',ex,extr:'Yaşlı <b>bekçi</b> merdivenden çıktı.',hint:'<b>x</b>',imgs:['']};DV++;
  const c=smBlank(x),re=smBlankRe(smPlain(ex),w),t=sbTokens(x);
  let sp=ttsChunks(ex.replace(/<[^>]+>/g,'')).join(' ');
  document.getElementById('sh').innerHTML='';card(w,'x',l);await W(120);const sh=document.getElementById('sh');
  return{metin:sh.textContent.slice(0,400),post:c&&c.post,rp:re&&re.post,tok:t&&t.join(' '),sp,goster:sh.textContent.includes(e.trim().slice(0,2)),ov:document.scrollingElement.scrollWidth-innerWidth,shOv:sh.scrollWidth-sh.clientWidth}},[l,S[l],e,theme]);
 const temiz=(S[l].join('')).replace(/\s+/g,' ');
 assert.equal(r.post,S[l][2],id+' boşluk doldur');assert.equal(r.rp,S[l][2],id+' boşluk (yedek yol)');assert.equal(r.tok,temiz,id+' cümle kur');assert.equal(r.sp,temiz,id+' seslendirme');assert(r.goster,r.metin+id+' kartta emoji görünür');assert(r.ov<=0&&r.shOv<=1,id+' taşma '+JSON.stringify(r))}
// Yönergeler
const kok=path.join(__dirname,'..'),oku=f=>fs.readFileSync(path.join(kok,f),'utf8');
assert.equal((oku('ai.js').match(/must picture THIS MEANING/g)||[]).length,4,'ai.js dört yönerge');assert(!/ONE fitting (single code point )?emoji/.test(oku('ai.js')));
assert(/Emoji kelimenin O ANLAMINI/.test(oku('claudefix.js')));assert(/KILAVUZ K10/.test(oku('tools/sozluk-depo/KURALLAR.md')));assert(/\| K10 \|/.test(oku('docs/KILAVUZ.md')));
// Depo denetçisi
const kart=(...es)=>({format:'lexora-sozluk-depo-v1',l:'en',at:'2026-12-25',forms:[],skip:[],cards:[{w:'keeper',card:{pos:'Noun',cefr:'B1',freq:2,yds:false,category:'İş',hint:'<b>x</b>',senses:es.map((e,i)=>({tr:'bekçi'+i,en:'guard',sentence:'The old <b>keeper</b>'+(e?' '+e:'')+' climbed the narrow stairs every evening.',sentence_tr:'<b>bekçi</b>'}))}}]});
const den=(o)=>{const f=path.join(os.tmpdir(),'k10.json');fs.writeFileSync(f,JSON.stringify(o));const r=spawnSync('python3',[path.join(kok,'tools/sozluk-depo/denetle.py'),f,'--emoji'],{encoding:'utf8'});return[r.status,r.stdout]};
for(const e of['💂','💂🏰','💂🏰🔑','🛠️'])assert.equal(den(kart(e))[0],0,'geçer '+e+den(kart(e))[1]);
assert(/çok emoji/.test(den(kart('💂🏰🔑🚪'))[1]));assert(/aynı emoji/.test(den(kart('💂','💂'))[1]));assert(/emoji yok/.test(den(kart(''))[1]));assert(/keeper \| bekçi0 \| 💂🏰/.test(den(kart('💂🏰'))[1]));
assert.deepEqual(er,[]);await b.close();console.log('PASS kart-emoji-v947')})().catch(e=>{console.error(e);process.exit(1)});
