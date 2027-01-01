// kapak.svg → kapak-hatalarim.jpg (1280×720). Çalıştır: PLAYWRIGHT_PATH=… node tools/kapak-hatalarim/ciz.cjs
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});await p.setContent('<style>body{margin:0}svg{display:block}</style>'+fs.readFileSync(path.join(__dirname,'kapak.svg'),'utf8'));await p.screenshot({path:path.join(__dirname,'../../kapak-hatalarim.jpg'),type:'jpeg',quality:88});await b.close()})();
