// v339: every feed source can be added; Ekle runs in the background (preview closes at once, toast on finish/failure); newest 10 + "Eskileri yükle".
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
if(process.env.SHOT)await p.exposeFunction('__shot',async n=>{await p.evaluate(()=>{const e=document.querySelector('.fdmore,.fdend');e&&e.scrollIntoView({block:'center'})});await p.waitForTimeout(250);await p.screenshot({path:'/tmp/t/'+n+'.png'})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.texts=[];D.courses=[];D.feedSeen=[];save();const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const long=('This is a sentence for the lesson text. '.repeat(30)).trim(),out={};const toasts=[];const _t=window.toast;window.toast=(m,ms)=>{toasts.push(m);_t(m,ms)};
 const mk=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const tx6='Intro.\\nTRANSCRIPT\\n'+Array.from({length:12},(_,i)=>'Hello and welcome to the show number '+i+', where we talk about many interesting things today.').join(' ')+'\\nVOCABULARY\\nfoo';
 window.webFetchArticle=async u=>{await wait(150);return String(u).includes('learningenglish')?{text:tx6.replace(/\\\\n/g,'\\n'),img:''}:{text:long,img:''}};
 window.youtubeCaptionKey=()=>'k';window.youtubeTranscriptCaptions=async()=>({cues:[{t:'Hello there my friend.',a:0,b:2},{t:'Second line here.',a:2,b:4}],src:'youtube-captions'});
 window.lxFetchAudio=async()=>new Blob([new Uint8Array(30000)],{type:'audio/mpeg'});window.lxAuStore=async()=>{};
 window.audioTranscriptGemini=async()=>[{t:'Gemini line one is here.',a:0,b:2},{t:'Gemini line two is here.',a:2,b:4}];
 aiSave({key:'g'});
 window.fetch=async u=>{u=String(u);const J=o=>new Response(JSON.stringify(o),{status:200});
  if(u.includes('rest_v1/feed/featured'))return J({news:[{story:'Storm hits the coast of a country, causing wide damage and many evacuations.',links:[{titles:{normalized:'Storm'},extract:'A storm is a disturbance.'}]}],mostread:{articles:[{title:'Foo_bar',titles:{normalized:'Foo bar'},extract:long,views:5}]},tfa:{title:'Tfa_x',titles:{normalized:'Tfa x'},extract:long},onthisday:[{year:1900,text:'Something happened that day in history.',pages:[{title:'Hist',titles:{normalized:'Hist'}}]}]});
  if(u.includes('feeds/voa.json'))return J({items:mk(2,i=>({title:'VOA story '+i,desc:'d',link:'https://learningenglish.voanews.com/a/x/'+i+'.html',au:'https://x.test/a'+i+'.mp3',text:long,date:'2026-12-1'+i}))});
  if(u.includes('feeds/youtube.json'))return J({items:[{id:'abcdefghijk',title:'Vid one',link:'https://www.youtube.com/watch?v=abcdefghijk',desc:'A video.',ch:'Chan',lang:'en',date:'2026-12-10'}]});
  if(u.includes('feeds/bbcaudio.json'))return J({items:[{src:'6min',name:'BBC 6 Minute English',title:'Six min ep',desc:'d',link:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-261210',au:'https://bbca.test/six.mp3',date:'2026-12-09',dur:360},{src:'gnp',name:'Global News Podcast',title:'Global ep',desc:'d',link:'',au:'https://bbca.test/gnp.mp3',date:'2026-12-08',dur:1620}]});
  if(u.includes('feeds/bbc.json'))return J({items:[{title:'BBC headline',desc:'d',link:'https://www.bbc.com/news/a-1',cat:'world',date:'2026-12-07'}]});
  if(u.includes('feeds/mags.json'))return J({items:mk(25,i=>({title:'Sci article '+i,desc:'d',link:'https://www.sciencedaily.com/releases/'+i+'.htm',date:'2026-11-'+String(30-Math.min(i,29)).padStart(2,'0'),src:'sd',name:'ScienceDaily',lang:'en'}))});
  if(u.includes('w/api.php'))return J({query:{pages:{1:{extract:long+'\\n\\n'+long}}}});return new Response('{}',{status:404})};
 tab='lib';libView='feed';draw();await feedLoad('en');await wait(800);
 const kinds=[['v',0,'VOA'],['b',0,'BBC'],['a',0,'6min'],['m',0,'mag'],['y',0,'yt'],['n',0,'wp-news'],['t',0,'wp-tfa'],['r',0,'wp-read'],['o',0,'wp-otd']];
 // arka plan davranışı: önizleme hemen kapanmalı, hemen "ekleniyor" durumu görünmeli
 feedSrcSet('all');
 await feedPreview('m',0);await wait(500);out.pvOpen=!!document.getElementById('fdpv');const t0=Date.now();const pr=feedAdd('m',0,1);out.pvClosedAtOnce=!document.getElementById('fdpv');out.syncMs=Date.now()-t0;/* v999: 'Ekleniyor' bildirimi yok, düğme döner; bitince 'Ders eklendi' kartı çıkar */out.queued=!toasts.some(x=>/Ekleniyor/.test(x));await pr;out.done=/Ders eklendi/.test((document.getElementById('lxAdded')||{}).textContent||'')&&/Sci article 0/.test(document.getElementById('lxAdded').textContent)&&!!document.querySelector('#lxAdded .la-go');document.getElementById('lxAdded')?.remove();
 out.dup=await (async()=>{const a=feedAdd('v',0),b2=feedAdd('v',0);await a;await b2;return D.texts.filter(t=>t.n==='VOA story 0').length})();
 for(const[k,i,nm]of kinds){if(nm==='VOA'||nm==='mag')continue;const n0=D.texts.length;await feedAdd(k,i);out[nm]=D.texts.length>n0}
 // Global News: yazılı metin yok -> Gemini ile döküm (kredi varken)
 const n1=D.texts.length;await feedAdd('a',1);out.gnp=D.texts.length>n1&&D.texts[D.texts.length-1].n==='Global ep';
 // kredi bitince: sesi indirmeden hemen anlaşılır hata
 D.texts=D.texts.filter(t=>t.n!=='Global ep');D.feedSeen=[];window._aiDown=Date.now()+600000;let dl=0;window.lxFetchAudio=async()=>{dl++;return new Blob([new Uint8Array(30000)])};
 const tt=toasts.length;await feedAdd('a',1);out.gnpDownMsg=toasts.slice(tt).some(x=>/⚠️ Eklenemedi.*kredisi/.test(x));out.noDownload=dl===0;window._aiDown=0;
 // sayfalama: bilim dergisi 25 kayıt (1 eklendi) -> 10 + eskileri yükle
 D.feedSeen=[];D.texts=[];save();feedSrcSet('sd');await wait(100);out.sd0=document.querySelectorAll('.fdc').length;out.more0=!!document.querySelector('.fdmore');if(window.__shot)await window.__shot('more');feedMore();await wait(100);out.sd1=document.querySelectorAll('.fdc').length;feedMore();await wait(100);out.sd2=document.querySelectorAll('.fdc').length;out.end=!document.querySelector('.fdmore')&&!!document.querySelector('.fdend');if(window.__shot)await window.__shot('end');
 out.toasts=toasts.filter(x=>/⚠️/.test(x));return out});
console.log(JSON.stringify(r),er);
assert(r.pvOpen&&r.pvClosedAtOnce&&r.queued&&r.done,'background add');assert(r.syncMs<100,'feedAdd returned slowly '+r.syncMs);assert.strictEqual(r.dup,1,'dup');
for(const k of['BBC','6min','yt','wp-news','wp-tfa','wp-read','wp-otd','gnp'])assert(r[k],k+' not added');
assert(r.gnpDownMsg&&r.noDownload,'ai-down fast fail');assert(r.sd0===10&&r.more0&&r.sd1===20&&r.sd2===25&&r.end,'pagination '+[r.sd0,r.sd1,r.sd2]);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
