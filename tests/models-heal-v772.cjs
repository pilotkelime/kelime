// v772: standart kart türü (mid 'builtin') tanımı D.models'tan kaybolsa da denetçi kartı okur ve tanım kendiliğinden geri kurulur.
// Pilot'un gerçek kartından alınan kayıt: tanım yokken 4 sahte eksik çıkıyordu (15 bin kartta), kart aslında tam.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());const boot=async()=>{await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined')};await boot();
const HINT='<div class="hint" style="margin:14px 6px 4px;padding:10px 12px;border-radius:12px;font-size:17px;line-height:1.45;text-align:left;background:rgba(242,194,0,.15);border-left:4px solid #f2c200;color:#a07800"><span style="display:block;font-size:13px;font-weight:bold;opacity:.8;margin-bottom:2px">💡 Hafıza ipucu</span>prohibit (yasaklamak) → <b>prohibited · + ed</b> (-ed biçimi).</div>';
const TR='<span onclick="var t=this.nextElementSibling;t.style.display=(t.style.display==\'block\')?\'none\':\'block\'" style="cursor:pointer;font-size:15px;padding:0 4px;white-space:nowrap;opacity:.8">🇹🇷</span><span style="display:none;font-size:16px;font-style:italic;opacity:.85;margin:2px 0 4px">Bu demokratik ülkede vatandaşların görüşlerini özgürce dile getirmeleri <b>yasak</b> değil.</span>';
const r1=await p.evaluate(async({HINT,TR})=>{const out={};
 for(const l of ['en','de','ru'])D.words[l+':prohibited']={lem:l+':prohibit',w:'prohibited',s:2,lv:4,cfx:1,tr:'yasaklanmış, men edilmiş',en:'formally forbidden by law, banned',ex:'In this democratic nation, citizens are not prohibited 🚫 from freely expressing their opinions.',extr:'Bu demokratik ülkede vatandaşların görüşlerini özgürce dile getirmeleri yasak değil.',pos:'Verb',hint:'prohibit (yasaklamak) → prohibited · + ed (-ed biçimi).',cefr:'B2',category:'Hukuk',tags:'LingQ verb c1 Siklik::3_Cok_sik',sck:1,sgk:1,
  note:{mid:'builtin',f:['prohibited','','<div>In this democratic nation, citizens are not <b>prohibited</b> 🚫 from freely expressing their opinions. '+TR+'</div>','yasaklanmış, men edilmiş','formally forbidden by law, banned','⭐⭐⭐ Verb · B2 · Hukuk'+HINT]}};
 delete D.models.builtin;
 const iss=k=>lxCardIssues(k,D.words[k],null).map(i=>i[0]+': '+i[1]);
 out.noDef=!D.models.builtin;out.en=iss('en:prohibited').filter(x=>/okunamadı|ipucu yok|yıldızı|türü eksik/i.test(x));
 out.rows={};for(const l of ['en','de','ru'])out.rows[l]=lxFixRows(l).filter(r=>r.key===l+':prohibited').flatMap(r=>r.issues.map(i=>i[1])).filter(x=>/okunamadı|ipucu yok|yıldızı|türü eksik/i.test(x)).length;
 out.healed=!!(D.models.builtin&&D.models.builtin.flds&&D.models.builtin.flds.length===6);
 delete D.models.builtin;save();await flush();return out},{HINT,TR});
await boot();
const r2=await p.evaluate(()=>({boot:!!(D.models&&D.models.builtin&&Array.isArray(D.models.builtin.flds)),again:lxModelsHeal(),note:noteOf(D.words['en:prohibited']).mid}));
console.log(JSON.stringify([r1,r2]));
assert(r1.noDef,'tanım silindi');assert.deepStrictEqual(r1.en,[],'tanım yokken denetçi kartı okur: sahte eksik yok '+r1.en);assert.deepStrictEqual(r1.rows,{en:0,de:0,ru:0},'üç dilde eksik listesine girmez');assert(r1.healed,'denetim tanımı geri kurar');
assert(r2.boot,'açılışta tanım kendiliğinden kurulur');assert.strictEqual(r2.again,false);assert.strictEqual(r2.note,'builtin');
assert(!errs.length,errs.join());console.log('OK models-heal-v772');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
