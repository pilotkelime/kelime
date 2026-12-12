const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const f=webFindAudio,B='https://site.test/news/a';return[
 f('<meta property="og:audio" content="https://cdn.test/x.mp3">',B),
 f('<audio controls src="/media/ep1.m4a"></audio>',B),
 f('<audio><source src="clip.ogg" type="audio/ogg"></audio>',B),
 f('{"contentUrl":"https:\\/\\/cdn.test\\/a\\/b.mp3?x=1&amp;y=2"}',B),
 f('<a href="https://cdn.test/pod/ep9.mp3">listen</a>',B),
 f('<p>no audio here</p><script src="https://x.test/app.js"></script>',B),
 f('<audio src="https://ads.doubleclick.net/x.mp3"></audio><a href="https://cdn.test/real.mp3">r</a>',B)]});
assert.deepStrictEqual(r,['https://cdn.test/x.mp3','https://site.test/media/ep1.m4a','https://site.test/news/clip.ogg','https://cdn.test/a/b.mp3?x=1&y=2','https://cdn.test/pod/ep9.mp3','','https://cdn.test/real.mp3'],JSON.stringify(r));
console.log('OK',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
