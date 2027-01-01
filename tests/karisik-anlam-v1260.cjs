// v1260 — K39: iki ayrı anlam tek satırda durmaz. Karışık satır bulunur, düzeltme sırasına girer; bölününce 4 doluysa 5 olur; resim ve seviye kendi anlamında kalır; yeni karışık satır kabul edilmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs'),os=require('os'),cp=require('child_process');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();for(const[W,H,l]of[[412,891,'en'],[360,700,'de']]){const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof lxMixed==='function'&&window.lxAnlam);
 const r=await p.evaluate(async l=>{const o={},K=l+':key';setAppLang(l);D.trFixV=2;D.words={};
  o.mx=['anahtar; (sıfat) kilit, çok önemli / tuş (klavye)','(sıfat) düz, yatay (fiil) düzlemek','yanıt (isim) / (isim) cevap','tuş (a; b) / çizmek, kazımak','(key in) (veri) girmek, tuşlamak','<div>bir&nbsp;iki</div>','klips; kısa video'].map(x=>lxMixed(x).join());
  const s=(tr,en,x)=>({tr,en,sentence:'This is the long test sentence with <b>key</b> 🔑 number '+x+' here.',sentence_tr:'Bu <b>'+tr.split(',')[0]+'</b> cümlesi '+x});
  const base=[s('anahtar; (sıfat) kilit, çok önemli','lock opener, crucial','one'),s('tuş (klavye)','button','two'),s('(key in) (veri) girmek, tuşlamak','type','three'),s('(arabayı) anahtarla çizmek','scratch','four')];
  const mk=()=>{D.words={};D.words[K]={w:'key',l,s:1,lv:3,addAt:1};aiApply(K,{pos:'Noun',cefr:'A1',freq:3,yds:false,category:'Günlük',hint:'<b>KEY</b> ki',senses:JSON.parse(JSON.stringify(base))});const w=D.words[K];w.imgs=['a.png','b.png','c.png','d.png'];w.img='a.png';w.sl={0:3,1:1,2:1,3:1};DV++;return w};
  let w=mk();const G=await lxTextGaps();o.gap=(G.get(K)||[]).some(x=>/^KARIŞIK ANLAM: 1\. satır/.test(x));
  const card=(S,x)=>({key:K,rev:lxRevision(D.words[K]),trev:lxTextRev(D.words[K]),card:{senses:S,...x}}),f=(s,n)=>({...s,from:n});
  const five=[f({...base[0],tr:'anahtar',en:'car key'},1),f(base[1],2),f(s('kilit, çok önemli','crucial, essential','five'),0),f(base[2],3),f(base[3],4)];
  o.ok=lxClaudeCheck(card(five));o.six=lxClaudeCheck(card([...five,f(s('nota','note','six'),0)]));o.drop=lxClaudeCheck(card(five.slice(0,4)));
  lxClaudeApply(K,card(five).card);w=D.words[K];o.tr=w.tr;o.imgs=lxPhotoOld(w).map(x=>x==='lxslot_bos.png'?'':x);o.sl=[0,1,2,3,4].map(i=>w.sl[i]);o.after=((await lxTextGaps()).get(K)||[]).some(x=>/KARIŞIK/.test(x));
  o.stay=lxClaudeCheck(card(five.map((x,i)=>({...x,from:i+1}))));
  // karışık olmayan dolu kart: 5. anlam ancak "bolundu" ile; yeni karışık satır alınmaz
  mk();D.words[K].tr=D.words[K].tr.replace('; (sıfat) kilit',', kilit');const S5=[...base.map((x,i)=>f(i?x:{...x,tr:'anahtar'},i+1)),f(s('kilit','crucial','five'),0)];
  o.no5=lxClaudeCheck(card(S5));o.b5=lxClaudeCheck(card(S5,{bolundu:true}));o.newmix=lxClaudeCheck(card(base.map((x,i)=>f(x,i+1))));
  // elle bölme 4 doluyken
  mk();o.hand=lxAnlam.split(K,0,[1,2]);o.handN=senseList(D.words[K].tr).length;document.getElementById('undob')?.remove();
  mk();lxClaudeApply(K,card(five).card);o.guide=/bolundu/.test(lxFixGuide(true))&&!/yakın anlamın yanında bırak/.test(lxFixGuide(true));return o},l);
 const J=l+JSON.stringify(r,null,1);
 assert.deepEqual(r.mx,['0','0','','','','','0'],J);assert(r.gap,J);assert.equal(r.ok,'',J);assert(/1–5/.test(r.six),J);assert(/düşürülmüş/.test(r.drop),J);
 assert.equal(r.tr.split(' / ').length,5,J);assert.deepEqual(r.imgs,['a.png','b.png','','c.png','d.png'],J);assert.deepEqual(r.sl,[3,1,1,1,1],J);assert.equal(r.after,false,J);assert.equal(r.stay,'',J);
 assert(/1–4/.test(r.no5),J);assert.equal(r.b5,'',J);assert.equal(r.newmix,'İki ayrı anlam tek satırda',J);assert(r.hand&&r.handN===5,J);assert(r.guide,J);
 await p.evaluate(l=>{tab='dict';draw();card('key','',l)},l);await p.waitForTimeout(700);
 const u=await p.evaluate(()=>{const s=document.querySelector('#sh');return{t:/kilit, çok önemli/.test(s.innerText)&&/anahtarla çizmek/.test(s.innerText),w:document.documentElement.scrollWidth<=innerWidth}});assert(u.t&&u.w,l+JSON.stringify(u));
 if(SHOT)await p.screenshot({path:SHOT+'/key-'+l+'.png'});
 assert.deepEqual(er.filter(e=>!/allow-same-origin/.test(e)),[],J);await p.context().close()}await b.close();
 // depo denetçisi aynı kuralı uygular
 const S=(tr,i)=>({tr,en:['car opener','button','crucial','type','scratch'][i],sentence:`Please leave the small <b>key</b> ${['🔑','🎹','⭐','💻','🚗'][i]} on the table for number ${i}.`,sentence_tr:`Masaya <b>${tr}</b> bırak.`}),pk=(s,x)=>{const f=os.tmpdir()+'/kd.json';fs.writeFileSync(f,JSON.stringify({format:'lexora-sozluk-depo-v1',l:'en',cards:[{w:'key',card:{pos:'Noun',cefr:'A1',freq:3,yds:false,category:'Günlük',hint:'<b>KEY</b>',senses:s,...x}}],forms:[]}));const q=cp.spawnSync('python3',[__dirname+'/../tools/sozluk-depo/denetle.py',f],{encoding:'utf8'});return[q.status,q.stdout]},F=['anahtar','tuş (klavye)','kilit, çok önemli','girmek','çizmek'].map(S);
 let q=pk(F,{bolundu:true});assert.equal(q[0],0,q[1]);q=pk(F);assert(/anlam sayısı/.test(q[1]),q[1]);q=pk([S('anahtar; (sıfat) kilit',0)]);assert(/K39/.test(q[1]),q[1]);q=pk([S('yanıt (isim)',0)]);assert.equal(q[0],0,q[1]);
 console.log('PASS karisik-anlam-v1260')})().catch(e=>{console.error(e);process.exit(1)});
