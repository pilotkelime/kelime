const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const D={words:{},models:{}};for(let i=0;i<10;i++)D.words['en:word'+i]={w:'word'+i,s:1,tr:'anlam'+i,en:'synonym'+i,ex:'Example '+i,img:'image'+i+'.jpg'};
 const sources=JSON.stringify(D.words);let saved=0;
 const ctx={D,document:{getElementById:()=>null,querySelectorAll:()=>[]},fieldsOf:w=>[{},{}],wkey:(l,w)=>l+':'+w.toLowerCase(),esc:x=>String(x),fill(){},save(){saved++},draw(){},toast(){},aiReady:()=>true,aiRaw:async()=>JSON.stringify(Array.from({length:10},(_,i)=>({i,ru:'слово'+i,sentence:'Это слово '+i+'.'}))),lang:()=>D.lang};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../russian.js'),'utf8'),ctx);
 await vm.runInContext('russianTranslate(true)',ctx);
 assert.equal(Object.keys(D.words).filter(k=>k.startsWith('ru:')).length,10);
 assert.equal(saved,1);assert.equal(JSON.stringify(Object.fromEntries(Object.entries(D.words).filter(([k])=>k.startsWith('en:')))),sources);
 await vm.runInContext('russianTranslate(true)',ctx);assert.equal(saved,1);
 console.log('PASS: first ten illustrated cards are translated and saved automatically without edits');
})().catch(e=>{console.error(e);process.exitCode=1});
