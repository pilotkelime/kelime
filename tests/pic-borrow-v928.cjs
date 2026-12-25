// v928: çekimli biçimin resmi köke yalnız ilk anlam tutuyorsa verilir; önceden yanlış verilmiş resim kalkar (coating → coat).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),p=await b.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(()=>{const m=(l,w,tr,o)=>({w,l,s:1,tr,ex:w+' x.',...o});D.words={
 'en:coat':m('en','coat','palto, kaban / kaplama, tabaka, kat',{img:'T.png',picSh:'en:coating'}),'en:coating':m('en','coating','kaplama, yüzey kaplama',{img:'T.png',of:'en:coat'}),
 'en:walk':m('en','walk','yürümek',{img:'W.png',picSh:'en:walked'}),'en:walked':m('en','walked','yürüdü',{img:'W.png',of:'en:walk'}),
 'en:bank':m('en','bank','banka',{img:'B.png',tags:'Resim::Guncel'}),'en:banks':m('en','banks','kıyılar',{img:'B.png',of:'en:bank'}),
 'en:paint':m('en','paint','boya / resim yapmak'),'en:painting':m('en','painting','tablo',{img:'P.png',lem:'en:paint'}),
 'de:teddy':m('de','Teddy','oyuncak ayı'),'de:teddys':m('de','Teddys','oyuncak ayılar',{img:'D.png',lem:'de:teddy'})};
 lemmaIdx=null;D.picFx=0;D.picSh=Date.now();lxPicShare();lxPicShare(true);const W=D.words;return{coat:[W['en:coat'].img||'',W['en:coat'].rd,needsPic(W['en:coat'])],coating:W['en:coating'].img,walk:[W['en:walk'].img,W['en:walk'].rd],bank:[W['en:bank'].img,W['en:bank'].rd||0],paint:W['en:paint'].img||'',teddy:W['de:teddy'].img||'',again:lxPicShare(true)}});
const ok=JSON.stringify(r)===JSON.stringify({coat:['',[0],true],coating:'T.png',walk:['W.png',[0]],bank:['B.png',0],paint:'',teddy:'D.png',again:0});console.log(ok?'PASS':'FAIL '+JSON.stringify(r));await b.close();process.exit(ok?0:1)})();
