const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('anki.js','utf8');
const code=src.slice(src.indexOf('async function cardHtml('),src.indexOf('addEventListener("message",e=>'));
const model={css:'html,body{margin:0}.card{text-align:center;font:20px Arial;background:white}.tr,.en{margin:12px}.sent,.term{margin:12px}',tmpls:[{qfmt:'<div class="vs-cap">The <b>interplay</b> creates storms.<span class="vs-tr">Türkçe çeviri</span></div><div class="term">interplay</div>{{tts en_US:Kelime}}',afmt:'{{FrontSide}}<hr id="answer"><div class="tr"><div>1. etkileşim</div><div>2. karşılıklı etki</div></div><div class="en">interaction<br>interplay</div>'}]};
const fields={Kelime:'interplay'};
const ctx={pairField:()=>null,normFront:(q,a)=>[q,a],fieldsOf:()=>[model,fields],tmpl:(s,f,front)=>s.replace('{{FrontSide}}',front||'').replace('{{tts en_US:Kelime}}','<button class="ttsb">🔊</button>'),conf:()=>({autoSound:false}),getComputedStyle:()=>({getPropertyValue:x=>({'--bg':'#fff','--fg':'#123','--ac':'#168080'}[x]),colorScheme:'light'}),document:{documentElement:{},body:{}},cardLang:()=> 'en',imgData:async()=>'',JSON};
vm.createContext(ctx);vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),ctx);/* v915: tek dil kaydı */
vm.runInContext(src.match(/^function lxSpeakClean\(.*$/m)[0],ctx);/* kart betiğine gömülen gerçek metin temizleyici */
vm.runInContext(code,ctx);
(async()=>{const html=await vm.runInContext('cardHtml({},true,true)',ctx);
 const inner=html.match(/<script>(?:addEventListener[\s\S]*?\}\);)?\(function\(\)\{([\s\S]*?)<\/script>/)[1];new vm.Script('(function(){'+inner);
 assert.match(html,/spokenLang="en-US"/);
 assert.match(html,/class="tr"/);assert.match(html,/class="en"/);
 assert.doesNotMatch(html,/class="kbar"/);assert.match(html,/className='ttsb inline-audio'/);
 assert.match(html,/querySelectorAll\('#qa \.vs-cap'\)/);
 assert.match(html,/blocks\.forEach\(function\(e\)\{var en=e\.classList\.contains\('en1'\)[^;]*;audioButton\(e,en\?'en-US':lang,en\?'İngilizce anlam':label,false\)/);
 assert.match(html,/parts\.forEach\(function\(ns\)/);
 assert.match(html,/width:44px!important/);assert.match(html,/replace\(\/\\s\+\/g/);
 console.log('PASS: card HTML has inline sentence/word/per-meaning audio and embedded script parses')
})().catch(e=>{console.error(e);process.exitCode=1});
