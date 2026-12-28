// v1125: anlam tutsa da cümle farklıysa ödünç resim verilmez, verilmiş olan kalkar (muscled → muscle).
// v928: çekimli biçimin resmi köke yalnız ilk anlam tutuyorsa verilir; önceden yanlış verilmiş resim kalkar (coating → coat).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),p=await b.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(()=>{const m=(l,w,tr,o)=>({w,l,s:1,tr,ex:w+' x.',...o});D.words={
 'en:coat':m('en','coat','palto, kaban / kaplama, tabaka, kat',{img:'T.png',picSh:'en:coating'}),'en:coating':m('en','coating','kaplama, yüzey kaplama',{img:'T.png',of:'en:coat'}),
 'en:walk':m('en','walk','yürümek',{img:'W.png',picSh:'en:walked'}),'en:walked':m('en','walked','yürüdü',{img:'W.png',of:'en:walk'}),
 'en:bank':m('en','bank','banka',{img:'B.png',tags:'Resim::Guncel'}),'en:banks':m('en','banks','kıyılar',{img:'B.png',of:'en:bank'}),
 'en:paint':m('en','paint','boya / resim yapmak'),'en:painting':m('en','painting','tablo',{img:'P.png',lem:'en:paint'}),
 'de:teddy':m('de','Teddy','oyuncak ayı'),'de:teddys':m('de','Teddys','oyuncak ayılar',{img:'D.png',lem:'de:teddy'}),
 'en:muscle':m('en','muscle','kas, adale / güç',{img:'M.png',imgs:['M.png','M2.png'],picSh:'en:muscled',tags:'Resim::Guncel',gs:[0,1],gsh:{0:'a',1:'b'}}),'en:muscled':m('en','muscled','kaslı, adaleli',{img:'M.png',lem:'en:muscle'}),'en:muscle#1':m('en','muscle','kas, adale',{img:'M.png',of:'en:muscle',sn:1}),
 'en:breech':m('en','breech','silahın namlu arkası',{img:'H.png',tags:'Guncel'}),'en:breeches':m('en','breeches','binici pantolonu',{img:'H.png',gs:[0],nolink:1}),
 'en:arch':m('en','arch','kemer',{img:'E.png',picSh:'en:archer'}),'en:archer':m('en','archer','okçu',{img:'Y.png',gs:[0],nolink:1}),
 'en:own':m('en','own','sahip',{img:'NEW.png',gs:[0],picSh:'en:owned'}),'en:owned':m('en','owned','sahipti',{img:'OLD.png',lem:'en:own'}),
 'de:tag':m('de','Tag','gün',{ex:'Der Tag ist lang.'}),'de:tags':m('de','Tags','gün',{ex:'Der Tag ist lang.',img:'G.png',lem:'de:tag'})};
 lemmaIdx=null;D.picFx=0;D.picSh=Date.now();lxPicShare();lxPicShare(true);const W=D.words;return{coat:[W['en:coat'].img||'',W['en:coat'].rd,needsPic(W['en:coat'])],coating:W['en:coating'].img,walk:[W['en:walk'].img||null,W['en:walk'].rd],bank:[W['en:bank'].img,W['en:bank'].rd||0],paint:W['en:paint'].img||'',teddy:W['de:teddy'].img||'',muscle:[W['en:muscle'].img,W['en:muscle'].imgs,W['en:muscle'].rd,W['en:muscle'].gs,W['en:muscle'].gsh,needsPic(W['en:muscle'])],muscled:W['en:muscled'].img,sub:W['en:muscle#1'].img||'',breech:[W['en:breech'].img||'',W['en:breech'].rd,W['en:breeches'].img],arch:[W['en:arch'].img,W['en:arch'].rd],own:[W['en:own'].img,W['en:own'].rd||0],tag:W['de:tag'].img||'',again:lxPicShare(true)}});
const ok=JSON.stringify(r)===JSON.stringify({coat:['',[0],true],coating:'T.png',walk:[null,[0]],bank:['B.png',0],paint:'',teddy:'',muscle:['lxslot_bos.png',['lxslot_bos.png','M2.png'],[0],[1],{1:'b'},true],muscled:'M.png',sub:'',breech:['',[0],'H.png'],arch:['E.png',[0]],own:['NEW.png',0],tag:'G.png',again:0});console.log(ok?'PASS':'FAIL '+JSON.stringify(r));await b.close();process.exit(ok?0:1)})();
