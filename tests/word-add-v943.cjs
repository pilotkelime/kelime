// Sözlüğe elle kelime ve anlam ekleme: sözlük → depo → çevrim içi sırası; blow it up → blow up; anlam iki yönlü doğrulanır, uyumsuz anlam eklenmez;
// doğrulanan anlam otomasyona gider, cümlesiyle karta girer; reddedilen yeniden gönderilmez. 4 dil, 2 genişlik, 4 tema.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SH=process.env.SHOT;
const P={en:{own:'blow up',typed:'blow it up',form:'blew up',root:['blow','blew'],neu:'glimpse',dep:'worry about',typo:'glimpsse'},de:{own:'aufgeben',typed:'etwas aufgeben',neu:'Schal',dep:'warten auf',typo:'Schhal'},ru:{own:'взорвать',typed:'Взорвать',neu:'шарф',dep:'ждать',typo:'шаррф'},el:{own:'σπάω',typed:'Σπάω',neu:'κασκόλ',dep:'περιμένω',typo:'κασσκόλ'}};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [L,th,W] of [['en','light',412],['de','oled',360],['ru','dark',412],['el','ocean',360]]){const c=P[L];let net=true;
 const p=await(await b.newContext({viewport:{width:W,height:860},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=new URL(r.request().url());if(!net||!/translate\.googleapis/.test(u.host))return r.abort();const q=u.searchParams.get('q'),tl=u.searchParams.get('tl'),qca=u.searchParams.getAll('dt').includes('qca');let o=[[[q,q]]];
  if(tl==='tr'){if(q==='qqzz')o=[[['bir şey',q]]];if(q===c.own||nkk(q)===nkk(c.own))o=[[['havaya uçurmak',q]],[['verb',[],[['havaya uçurmak',[q]],['şişirmek',[q]]]]]];if(q===c.neu)o=[[['anlık bakış',q]],[['noun',[],[['anlık bakış',[q]],['atkı',[q]],['göz atma',[q]]]]]];if(q===c.typo&&qca)o=[[[q,q]],null,L,null,null,null,1,['<b>x</b>',c.neu]]}
  else if(q==='patlamak')o=[[['xx',q]],[['verb',[],[['yy',['patlamak']],[c.own,['patlamak']]]]]];else o=[[['zebra',q]]];r.fulfill({json:o})});
 function nkk(s){return s.toLowerCase()}
 await p.addInitScript(t=>localStorage.setItem('lexora-theme',t),th);await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxWA);
 await p.evaluate(async([L,c])=>{window.__lxNoAud=1;setAppLang(L);D.words={};const k=wkey(L,c.own);D.words[k]={w:c.own,l:L,s:1,lv:2};
  const card=n=>({pos:'Verb',cefr:'B1',freq:3,hint:'ipucu <b>x</b>',category:'Günlük',senses:n.map(t=>({tr:t,en:'synonym',sentence:'A <b>'+c.own+'</b> 💥.',sentence_tr:'Bir <b>'+t+'</b>.',from:0}))});window.__card=card;
  const r0=await lxClaudeAuto([{key:k,rev:lxRevision(D.words[k]),card:card(['havaya uçurmak','şişirmek'])}],()=>{});if(r0.cards!==1)throw Error('kurulum '+JSON.stringify(r0));
  if(c.root){D.words['en:blow']={w:'blow',l:'en',s:1,lv:1,tr:'üflemek'};D.words['en:blew']={w:'blew',l:'en',s:1,lv:1,of:'en:blow'}}
  const dc=card(['endişelenmek']);lxSozluk.lookup=async(l,w)=>w.toLowerCase()===c.dep.toLowerCase()?{w:c.dep,c:dc}:null;lxSozluk.fill=async k=>{const w=D.words[k];if(w.w!==c.dep)return false;delete w.tr;await lxClaudeAuto([{key:k,rev:lxRevision(w),card:dc}],()=>{});return true};tab='dict';dq='';draw()},[L,c]);
 const txt=()=>p.evaluate(()=>document.querySelector('#sh2 .wa').innerText),tap=t=>p.locator('#sh2 .wa').getByText(t,{exact:true}).tap(),fit=async n=>{const o=await p.evaluate(()=>{const m=document.querySelector('#sh2 .msh'),r=m.getBoundingClientRect();return[m.scrollWidth-m.clientWidth,r.left,r.right,document.documentElement.scrollWidth-innerWidth]});assert(o[0]<=1&&o[1]>=0&&o[2]<=W+1&&o[3]<=0,'taşma '+n+o);if(SH)await p.screenshot({path:`${SH}/wa-${L}-${n}.png`})};
 const kOwn=await p.evaluate(([L,c])=>wkey(L,c.own),[L,c]),before=await p.evaluate(k=>JSON.stringify([D.words[k].tr,D.words[k].sl,lxTextRev(D.words[k])]),kOwn);
 // araç çubuğu tek satır, taşma yok
 const tb=await p.evaluate(()=>[...document.querySelectorAll('.dtool>*')].map(e=>{const r=e.getBoundingClientRect();return[Math.round(r.top),r.left,r.right,r.height]}));assert(new Set(tb.map(x=>x[0])).size===1&&tb.every(x=>x[1]>=0&&x[2]<=W&&x[3]>=44),JSON.stringify(tb));if(SH)await p.screenshot({path:`${SH}/wa-${L}-0bar.png`});
 // 1) var olan kelime (öbek zamirli yazılsa da)
 await p.waitForTimeout(300);await p.locator('.dtadd').tap();await p.waitForTimeout(350);await p.fill('#waQ',c.typed);await p.locator('#sh2 button[type=submit]').tap();await p.waitForSelector('#sh2 [data-a=mean]');assert(/devam edelim/.test(await txt()));await fit('1var');
 if(c.form)assert.equal(await p.evaluate(([L,q])=>lxWA.find(L,q).k,[L,c.form]),kOwn);
 // 2) eksik anlam: uyumsuz → eklenmez; var olan → zaten var; doğru → eklenir
 await tap('Eksik anlam ekle');await p.waitForTimeout(350);const say=async v=>{await p.fill('#waM',v);await p.locator('#sh2 .wa-f button').tap();await p.waitForFunction(()=>{const r=document.getElementById('waR');return r&&r.innerText&&!/Doğrulanıyor/.test(r.innerText)});const T=await p.evaluate(()=>document.getElementById('waR').innerText);if(process.env.V)console.log(v,'→',T);return T};
 assert(/doğrulanamadı ve eklenmedi/.test(await say('muz')));assert.equal(await p.evaluate(k=>D.words[k].umean,kOwn),undefined);await fit('2uymaz');
 assert(/zaten var: 2\. anlam/.test(await say('Şişirmek')));assert(/doğrulandı ve eklendi/.test(await say('patlamak')));await fit('3anlam');
 assert(/zaten ekleniyor/.test(await say('patlamak')));
 net=false;assert(/İnternete ulaşılamadı/.test(await say('kabarmak')));net=true;
 assert.equal(await p.evaluate(k=>JSON.stringify([D.words[k].tr,D.words[k].sl,lxTextRev(D.words[k])]),kOwn),before,'hazır metin değişmez');
 // 3) otomasyon: iş gider, cevap gelince anlam cümlesiyle girer, eski anlam ve seviye durur
 const g=await p.evaluate(async([k,c])=>{const w=D.words[k],I=(await lxTextGaps()).get(k)||[],sig=lxUmSig(w),lv=JSON.stringify(w.sl),pack=JSON.parse(lxTextPack([k],await lxTextGaps(),'n')).words[k].issues.some(x=>/patlamak/.test(x));
  D.txtOut={sent:{[k]:[Date.now()+5,'r','p']}};const S=__card(['havaya uçurmak','patlamak','şişirmek']);S.senses[0].from=1;S.senses[2].from=2;S.senses.forEach(s=>s.sentence=s.sentence);const r=await lxClaudeAuto([{key:k,rev:lxRevision(w),card:S}],()=>{});const n=D.words[k];return{I,sig,pack,r,tr:n.tr,um:n.umean,sl:n.sl,rd:n.rd,open:lxUmOpen(n)}},[kOwn,c]);
 assert(g.I.some(x=>/KULLANICI ANLAMI.*patlamak/.test(x))&&g.pack&&g.sig,JSON.stringify(g));assert.equal(g.r.cards,1,JSON.stringify(g.r));assert(/patlamak/.test(g.tr)&&/havaya/.test(g.tr)&&/şişirmek/.test(g.tr));assert.equal(g.um,undefined);assert(!g.open);
 // 4) ayrıntılı denetim uygun bulmazsa: eklenmez, yeniden gönderilmez, kartta yazar
 const z=await p.evaluate(async k=>{const w=D.words[k];w.umean=[{t:'muz',ok:0,at:Date.now()}];D.txtOut={sent:{[k]:[Date.now()+5,'r','p']}};const S=__card(['havaya uçurmak','patlamak','şişirmek']);S.senses.forEach((s,i)=>s.from=i+1);await lxClaudeAuto([{key:k,rev:lxRevision(w),card:S}],()=>{});const n=D.words[k];D.txtOut={};return{no:n.umean&&n.umean[0].no,open:lxUmOpen(n),tr:n.tr,h:lxUmHtml(k)}},kOwn);assert(z.no&&!z.open&&!/muz/.test(z.tr)&&/eklenmedi/.test(z.h));
 // 5) depodaki kelime
 await p.evaluate(q=>lxWA.open(q),c.dep);await p.waitForSelector('#sh2 [data-a=add]');assert(/deposunda hazır/.test(await txt()));await p.waitForTimeout(350);await fit('4depo');await tap('Sözlüğüme ekle');await p.waitForFunction(()=>/depodan geldi/.test(document.querySelector('#sh2 .wa').innerText));assert(await p.evaluate(([L,q])=>D.words[wkey(L,q)].hint,[L,c.dep]));
 // 6) hiçbir yerde olmayan kelime: geçici anlam, istenmeyen çıkar; yazım hatasında öneri
 await p.evaluate(q=>lxWA.open(q),c.typo);await p.waitForFunction(()=>/bulunamadı/.test(document.querySelector('#sh2 .wa').innerText));assert((await txt()).includes(c.neu));await p.waitForTimeout(350);await fit('5yazim');await p.locator('#sh2 [data-a=w]').first().tap();await p.waitForSelector('#sh2 [data-a=t]');await fit('6yeni');
 await p.locator('#sh2 [data-a=t]').nth(1).tap();await tap('Sözlüğüme ekle');await p.waitForFunction(()=>/eklendi/.test(document.querySelector('#sh2 .wa').innerText));await fit('7eklendi');assert(await p.evaluate(q=>[...document.querySelectorAll('#dlist .drow b')].some(b=>b.textContent===q),c.neu),'yeni kelime listede');
 const n=await p.evaluate(async([L,q])=>{const k=wkey(L,q),w=D.words[k];return{w,gap:(await lxTextGaps()).has(k),typo:Object.keys(D.words).length}},[L,c.neu]);assert.equal(n.w.tr,'anlık bakış, göz atma');assert(n.w.prep&&n.w.s===1&&n.gap&&n.w.src==='elle');
 // 7) sözlük araması: yoksa sorar, varsa eksik anlam önerir
 await p.evaluate(()=>{document.getElementById('sh2').remove();tab='dict';dq='';draw()});await p.fill('#dq',c.typed);await p.waitForSelector('#dnmean');if(SH)await p.screenshot({path:`${SH}/wa-${L}-8ara.png`});await p.fill('#dq','qqzz');await p.waitForFunction(()=>/Ekleyeyim mi/.test(document.getElementById('dnet').innerText));if(SH)await p.screenshot({path:`${SH}/wa-${L}-9yok.png`});
 // 8) kelime kartından
 await p.evaluate(k=>{D.words[k].umean=[{t:'infilak etmek',ok:1,at:Date.now()}];lxRowOpen(k)},kOwn);await p.waitForSelector('#sh .wa-um');await p.waitForTimeout(300);if(SH)await p.screenshot({path:`${SH}/wa-${L}-akart.png`});await p.evaluate(()=>document.getElementById('addm').click());await p.waitForSelector('#sh2 #waM');const top=await p.evaluate(()=>{const r=document.getElementById('waM').getBoundingClientRect();return document.elementFromPoint(r.left+20,r.top+10).id});assert.equal(top,'waM','pencere kartın üstünde');
 assert.deepEqual(er,[]);console.log(L,'ok')}
await b.close();console.log('PASS word-add')})().catch(e=>{console.error(e);process.exit(1)});
