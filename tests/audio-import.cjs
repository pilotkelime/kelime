const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const real=window.fetch;window.fetch=async(u,o)=>{u=String(u);if(u.startsWith('https://voa.test/'))return new Response(new Blob([new Uint8Array(30000)],{type:'audio/mpeg'}),{status:200});return real(u,o)};
 D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t9',l:'en',c:'c1',n:'VOA',t:'Hello there. Second line.',src:'web',au:'https://voa.test/a',coverUrl:'https://upload.wikimedia.org/x.jpg'}];save();
 const t=D.texts[0],thumb=thumbOf(t);const ok=await lxAuImport(t);const have=await lxAuHas(t.au);return{thumb,ok,local:t.auLocal,src:t.auSrc,have,au:/__audio\/t9-/.test(t.au)}});
assert(r.thumb==='https://upload.wikimedia.org/x.jpg'&&r.ok&&r.local&&r.src==='https://voa.test/a'&&r.have&&r.au,JSON.stringify(r));
console.log('OK',JSON.stringify(r),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
