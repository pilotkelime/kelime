// v764: Sözlükten silme (v891: seviye kutusunda silme yok, kelime kartının altında): onayla kelime + anlam kartları silinir, eksik listesinden düşer, Geri al geri getirir. en/de/ru aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const out={};let asked=0,yes=true;window.confirm=()=>{asked++;return yes};
 for(const l of ['en','de','ru']){const o=out[l]={};D.lang=l;D.words={};D.words[l+':cil']={w:'cil',l,s:0};setLevel(D.words[l+':cil'],5);/* ✓ ile bilinen (stAt); v946 (kılavuz S8): topluca bilinen olan kelime eksik listesine girmez */D.words[l+':toplu']={w:'toplu',l,s:2};D.words[l+':kal']={w:'kal',l,s:1,lv:1,tr:'a / b'};D.words[l+':kal#1']={w:'kal',l,s:1,of:l+':kal',sn:1,tr:'a'};D.words[l+':kal#2']={w:'kal',l,s:1,of:l+':kal',sn:2,tr:'b'};
  DV++;go('dict');await W(500);o.gap0=lxFixRows(l).some(x=>x.key===l+':cil');o.bulk=lxFixRows(l).some(x=>x.key===l+':toplu');
  lxLevelPick(l+':cil');await W(100);o.pick=!!document.getElementById('lxLvOpen')&&!/sil/i.test(document.querySelector('.lx-lvbox').innerText.replace(/cil/g,''));document.getElementById('lxLvOpen').click();await W(400);const d=document.getElementById('delw');o.btn=!!d;
  yes=false;d.click();await W(100);o.cancel=!!D.words[l+':cil'];
  yes=true;document.getElementById('delw').click();await W(200);o.gone=!D.words[l+':cil'];o.gap1=lxFixRows(l).some(x=>x.key===l+':cil');o.picker=!!document.getElementById('lxLvPick');
  const u=document.querySelector('#undob button');o.undoBtn=!!u;if(u){u.click();await W(200)}o.back=!!D.words[l+':cil']&&D.words[l+':cil'].s===2;
  lxWordDelete(l+':kal#2');await W(200);o.kids=!D.words[l+':kal']&&!D.words[l+':kal#1']&&!D.words[l+':kal#2']}
 out.asked=asked;return out});
console.log(JSON.stringify(r));
for(const l of ['en','de','ru']){const o=r[l];assert(o.gap0,l+': önce eksik listesinde');assert(!o.bulk,l+': topluca bilinen kelime listeye girmez');assert(o.pick&&o.btn,l+': kutuda silme yok, kartta var');assert(o.cancel,l+': onay verilmezse silinmez');assert(o.gone&&!o.gap1&&!o.picker,l+': silindi, eksik listesinden düştü');assert(o.undoBtn&&o.back,l+': geri al geri getirir');assert(o.kids,l+': anlam kartları birlikte silinir')}
assert(!errs.length,errs.join());console.log('OK dict-word-delete');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
