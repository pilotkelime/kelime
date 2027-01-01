// v767: Ders Ayarları tek yer (ders içi menünün kalıcı ayarları, boş satır yok), ana sayfa dil menüsü (takılmadan), ok/geri düğmesi ortalı, sözlük Çalış düğmesi ve yeşil bayrak. en/de/ru, 384 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
 for(const l of ['en','de','ru'])for(let i=0;i<30;i++)D.words[l+':w'+l+i]={w:'w'+l+i,l,s:i%4?1:2,lv:1+i%4,tr:'anlam '+i,ex:'Ex '+i+'.'};
 D.texts.push({id:'t767',l:'en',n:'Plain text',t:'One two three. Four five six. Seven eight nine.'});save();DV++;
 // 1) ana sayfa: açılır menü, kelime sayıları, dil değişimi önbelleği bozmaz
 go('home');await W(400);const dd=()=>document.querySelector('.lx-dash .lx-language');
 out.add=[...dd().querySelectorAll('.lx-language-menu button:not([data-l])')].map(x=>[x.textContent.trim(),x===x.parentNode.lastElementChild]);out.menu=[...dd().querySelectorAll('.lx-language-menu button[data-l]')].map(x=>[x.dataset.l,/8 bilinen/.test(x.textContent)]);out.cur=dd().querySelector('.lx-lang-count').textContent;
 out.sw=[];for(const l of ['de','ru','en']){const dv=DV;dd().open=true;dd().querySelector('.lx-language-menu [data-l="'+l+'"]').click();await W(250);out.sw.push([D.lang,DV===dv,dd().querySelector('.lx-lang-current b').textContent,!dd().open])}
 // v768: ana sayfa yana kaymaz / yakınlaşmaz; raflar kendi içinde kayar
 out.lock=[getComputedStyle(document.documentElement).touchAction,getComputedStyle(document.getElementById('v')).touchAction,getComputedStyle(document.documentElement).overscrollBehaviorX,document.documentElement.scrollWidth<=innerWidth];
 // 2) Ders Ayarları: her dilde aynı liste, boş satır yok, pencere açık kalır
 out.langs={};
 for(const l of ['en','de','ru']){setAppLang(l);go('settings');await W(300);lxOpenLessonSettings();await W(200);const d=document.getElementById('lxLessonSettings');
  out.langs[l]={open:d.open,blank:d.querySelectorAll('.lx-lesson-blank,[aria-disabled=true]').length,groups:[...d.querySelectorAll('h4.lx-sgroup')].map(x=>x.textContent),secs:[...d.querySelectorAll('details.lx-ls-sec')].map(x=>x.dataset.k+(x.open?'+':'')),tall:d.scrollHeight,
   ids:['lxReadPrefs','lxls-rdAutoKnown','lxls-glossAi','lxls-pkTr','lxls-pkEn','lxls-pkSyn','lxls-pkAlt','lxls-pkImg','lxls-vCardResume','lxls-follow','lxls-sentHl','lxls-autoFollow','lxls-vtr','lxls-vtrLang','lxls-rspd','lxCourseVoice','lxls-autoSay','lxls-rdAutoNext','lxls-vAutoSent','lxls-vloop','lxls-rtheme','lxls-accent','ytCapSettingsKey'].filter(id=>!d.querySelector('#'+id)).concat(['lxls-goalNote','lxls-coinPopOn','lxls-dictStudyBtn','sndt'].filter(id=>!document.querySelector('#v #'+id)||d.querySelector('#'+id))),main:[...document.querySelectorAll('#v>h4.lx-sgroup')].map(x=>x.textContent),
   segs:['rdMode0','vlMode','pageFlow','gloss','vcc'].filter(k=>!d.querySelector('.lx-setblock[data-key="'+k+'"] .lx-segrow button[aria-pressed=true]')),
   plain:[...d.querySelectorAll('input[type=checkbox]')].filter(x=>x.getAttribute('role')!=='switch').length,
   wide:d.scrollWidth-d.clientWidth};d.close()}
 setAppLang('en');go('settings');await W(300);lxOpenLessonSettings();await W(200);const d=document.getElementById('lxLessonSettings');
 const seg=(k,v)=>d.querySelector('.lx-setblock[data-key="'+k+'"] button[data-v="'+v+'"]'),tg=id=>document.querySelector('#v #lxls-'+id),pick=(id,v)=>{const s=d.querySelector('#lxls-'+id);s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))};
 {const op=()=>[...d.querySelectorAll('details.lx-ls-sec[open]')].map(x=>x.dataset.k);d.querySelector('.lx-ls-sec[data-k=look]>summary').click();await W(120);const a=op();d.querySelector('.lx-ls-sec[data-k=tts]>summary').click();await W(120);const b2=op();const bl=tg('rdAutoKnown').getBoundingClientRect();d.scrollTop=0;await W(50);const bl2=tg('rdAutoKnown').getBoundingClientRect();out.acc=[a,b2,(tg('rdAutoKnown').closest('details')||{dataset:{}}).dataset.k];d.querySelectorAll('details.lx-ls-sec,details.lx-ls-sub').forEach(x=>x.open=true);await W(150)}
 d.scrollTop=300;const y0=d.scrollTop;
 seg('rdMode0','sent').click();seg('vlMode','page').click();seg('pageFlow','lines').click();seg('gloss','all').click();seg('vcc','both').click();
 for(const id of ['pkEn','sentHl','vtr','autoSay','vloop','goalNote','coinPopOn','vCardResume','rdAutoKnown','autoFollow','glossAi','rdAutoNext','vAutoSent'])tg(id).click();
 pick('follow','off');const swt=(g,v)=>d.querySelector('#lxls-'+g+' button[data-v="'+v+'"]');swt('rtheme','night').click();swt('accent','coral').click();{const pv=d.querySelector('#lxls-pv'),cs=getComputedStyle(pv);out.pv=[pv.dataset.t,pv.dataset.a,cs.backgroundColor,getComputedStyle(pv.querySelector('u')).color,swt('rtheme','night').classList.contains('on'),swt('rtheme','app').classList.contains('on'),d.querySelectorAll('#lxls-rtheme button').length,d.querySelectorAll('#lxls-accent button').length,d.querySelectorAll('#lxls-look select').length]}pick('vtrLang','de');tg('rspd').click();document.querySelector('#lxRate [data-r="0.8"]').click();await W(100);
 const rp=readerPrefs();
 out.set={rdMode0:D.rdMode0,vlMode:D.vlMode,pageFlow:rp.pageFlow,gloss:rp.gloss,vcc:D.vcc,pkEn:rp.pkEn,sentHl:rp.sentHl,vtr:D.vtr,autoSay:D.autoSay,vloop:D.vloop,goalNote:D.goalNote,coinPopOn:D.coinPopOn,vCardResume:D.vCardResume,rdAutoKnown:D.rdAutoKnown,autoFollow:rp.autoFollow,glossAi:rp.glossAi,rdAutoNext:D.rdAutoNext,vAutoSent:D.vAutoSent,wordFollow:rp.wordFollow,sep:rp.sepTheme,theme:rp.theme,accent:rp.accent,vtrLang:D.vtrLang,rspd:D.rspd};
 out.stay=[d.open,d.scrollTop===y0,seg('gloss','all').getAttribute('aria-pressed'),seg('gloss','off').getAttribute('aria-pressed')];
 pick('follow','flow');swt('rtheme','app').click();seg('pageFlow','auto').click();out.back=[readerPrefs().wordFollow,readerPrefs().wordStyle,readerPrefs().sepTheme,readerPrefs().pageFlow==null];
 // yeniden açınca seçimler işaretli
 d.close();lxOpenLessonSettings();await W(150);out.reopen=[seg('rdMode0','sent').getAttribute('aria-pressed'),seg('vcc','both').getAttribute('aria-pressed'),tg('vloop').checked,d.querySelector('#lxls-rspd span').textContent.replace('×','')];
 // geri düğmesi ve oklar ortalı
 const mid=(a,bx)=>{const q=a.getBoundingClientRect(),w=bx.getBoundingClientRect();return [Math.abs(q.left+q.width/2-(w.left+w.width/2)),Math.abs(q.top+q.height/2-(w.top+w.height/2))]};
 const bk=d.querySelector('header .lx-back');out.bk=[Math.round(bk.getBoundingClientRect().width),Math.round(bk.getBoundingClientRect().height),bk.textContent.trim(),...mid(bk.querySelector('svg'),bk)];
 d.scrollTop=0;out.chev=[...d.querySelectorAll('.lx-crow-go')].map(c=>mid(c,c.closest('.lx-crow'))[1]);
 lxTypeOpen('main');await W(200);const tb=document.querySelector('#lxType header .lx-back');out.tbk=[tb.textContent.trim(),...mid(tb.querySelector('svg'),tb)];document.getElementById('lxType').close();await W(100);d.close();
 out.mainChev=[...document.querySelectorAll('#v .lx-setrow>.lx-crow-go')].filter(c=>c.getBoundingClientRect().width>0).map(c=>{const m=mid(c,c.closest('.lx-crow')),q=c.getBoundingClientRect(),w=c.closest('.lx-crow').getBoundingClientRect();return [m[1],Math.round(w.right-q.right)]});
 out.studyRow=!!document.querySelector('#v #lxls-dictStudyBtn');
 // v774: yazı boyutu 36'ya kadar; 'Görünümü sıfırla' yalnız görünüm ayarlarını standart ölçüye döndürür
 {lxOpenLessonSettings();await W(150);rpQuick('size',33);rpQuick('line',2.2);rpQuick('listSize',30);rpQuick('glSize',60);rpQuick('weight','bold');rpQuick('font','serif');rpQuick('accent','coral');rpQuick('gloss','blue');D.readerPrefs={...readerPrefs(),appearance:{caption:{size:30,line:1.4,weight:'bold',font:'serif',color:'auto'}}};save();
  const realC=window.confirm;window.confirm=()=>false;const no=lxLookReset();window.confirm=()=>true;const d3=document.getElementById('lxLessonSettings');const rowIn=!!d3.querySelector('#lxls-reset');d3.querySelector('#lxls-reset').click();window.confirm=realC;await W(150);const q=readerPrefs();
  out.reset=[no,rowIn,q.size,q.line,q.weight,q.font,q.listSize===undefined,q.glSize===undefined,q.appearance===undefined,q.accent===undefined,q.gloss,d3.open,getComputedStyle(document.body).getPropertyValue('--reader-size').trim()];d3.close()}
 // 3) davranış: açılış modu, bildirim anahtarları
 openL(D.texts.findIndex(t=>t.id==='t767'));await W(300);out.openMode=[tab,mode];D.rdMode0='read';openL(D.texts.findIndex(t=>t.id==='t767'));await W(200);out.openMode2=mode;
 {rdMenu();await W(250);window.readerPrefTab='theme';readerPrefsMenu();await W(250);for(let i=0;i<30;i++)rpSize(1);out.big=[readerPrefs().size,!!document.querySelector('#sh2 .rp-reset-all')];rpQuick('size',17);const x2=document.getElementById('sh2');if(x2)x2.remove()}
 D.coinPopOn=false;coinPop(3);out.pop0=document.querySelectorAll('.cpop').length;D.coinPopOn=true;coinPop(3);out.pop1=document.querySelectorAll('.cpop').length;
 // 4) sözlük: Çalış düğmesi oku düğmenin içinde; yeşil bayrak yok
 go('dict');await W(600);const sb=document.getElementById('dstudy'),sn=document.getElementById('dstudyn'),a=getComputedStyle(sn,'::after'),bq=sb.getBoundingClientRect(),nq=sn.getBoundingClientRect();
 out.dst=[sb.hidden,a.position,a.width,nq.top>=bq.top&&nq.bottom<=bq.bottom,getComputedStyle(sn,'::before').height];
 document.querySelector('#dlist .drow').click();await W(500);out.flags=[...document.querySelectorAll('#lxflags button')].map(x=>x.dataset.f);document.getElementById('sh').innerHTML='';
 dSelStart(document.querySelector('#dlist .drow').dataset.k);out.bar=[...document.querySelectorAll('#dselbar button')].map(x=>x.textContent.trim()).filter(t=>/Kontrol/.test(t)).length;dSelEnd();
 return out});
console.log(JSON.stringify(r));
assert.deepStrictEqual(r.menu,[['en',true],['de',true],['ru',true]],'ana sayfa menüsü: üç dil, bilinen kelime sayısıyla (v798)');assert.deepStrictEqual(r.add,[['Dil ekle',true]],'v915 (kılavuz D2): menünün sonunda tek "Dil ekle" satırı');assert.strictEqual(r.cur,'8');
assert.deepStrictEqual(r.sw,[['de',true,'DE',true],['ru',true,'RU',true],['en',true,'EN',true]],'dil değişir, önbellek (DV) bozulmaz, menü kapanır');
assert.deepStrictEqual(r.lock,['pan-x pan-y','pan-y','none',true],'ana sayfa: yakınlaşma ve yana kayma kapalı '+r.lock);
const g0=JSON.stringify(r.langs.en.groups);
for(const [l,o] of Object.entries(r.langs)){assert(o.open,l+': pencere açık');assert.strictEqual(o.blank,0,l+': boş satır yok');assert.deepStrictEqual(o.ids,[],l+': eksik ayar '+o.ids);assert.deepStrictEqual(o.segs,[],l+': seçili değeri olmayan sıra '+o.segs);assert.strictEqual(o.plain,0,l+': düz onay kutusu yok');assert(o.wide<=1,l+': yatay taşma yok');assert.strictEqual(JSON.stringify(o.groups),g0,l+': başlıklar aynı')}
assert.deepStrictEqual(r.langs.en.groups,['Okuma','Görünüm','Kelimeler ve çeviri','Ses ve video']);assert.deepStrictEqual(r.langs.en.main,['Görünüm','Dersler','Sözlük','Hedef ve bildirimler','Çalışma modları','Kartlar ve istatistik','Yapay zekâ','Veri ve bakım','Yardım','Hakkında'],'v771+v893: Ayarlar mantık sırası '+r.langs.en.main);
for(const [l,o] of Object.entries(r.langs)){assert.deepStrictEqual(o.main,r.langs.en.main,l+': ana ayar başlıkları aynı');assert.deepStrictEqual(o.secs,['mode','type','look','words','gloss','tr','list','tts','follow','video'],l+': v770 bölümler kapalı gelir '+o.secs);assert(o.tall<1500,l+': kapalı menü kısa ('+o.tall+')')}
assert.deepStrictEqual(r.acc,[['look'],['tts'],'blue'],'başlığa dokununca açılır, aynı anda tek bölüm açık; mavi kelime ayarı Kelimeler başlığının altında '+JSON.stringify(r.acc));
assert.deepStrictEqual(r.set,{rdMode0:'sent',vlMode:'page',pageFlow:'lines',gloss:'all',vcc:'both',pkEn:false,sentHl:true,vtr:true,autoSay:true,vloop:true,goalNote:false,coinPopOn:false,vCardResume:false,rdAutoKnown:false,autoFollow:false,glossAi:false,rdAutoNext:false,vAutoSent:false,wordFollow:false,sep:true,theme:'night',accent:'coral',vtrLang:'de',rspd:0.8},'her denetim kendi ayarını yazar');
assert.deepStrictEqual(r.stay,[true,true,'true','false'],'ayar değişince pencere kapanmaz, yerinden oynamaz');assert.deepStrictEqual(r.back,[true,'flow',false,true]);
assert.deepStrictEqual(r.pv,['night','coral','rgb(21, 24, 29)'/* v934 (kılavuz M9): koyu tonda lacivert yok, #15181d */,'rgb(255, 147, 134)',true,false,6,6,0],'tema ve vurgu: renk kutuları + canlı örnek (açılır liste yok) '+JSON.stringify(r.pv));
assert.deepStrictEqual(r.reopen,['true','true',true,'0.8'],'yeniden açınca seçimler işaretli');
assert(r.bk[0]===44&&r.bk[1]===44&&r.bk[2]===''&&r.bk[3]<=0.6&&r.bk[4]<=0.6,'geri düğmesi 44 px, simge tam ortada '+r.bk);assert(r.tbk[0]===''&&r.tbk[1]<=0.6&&r.tbk[2]<=0.6,'yazı penceresi geri düğmesi ortada');
assert(r.chev.length>=1&&r.chev.every(x=>x<=1),'pencere okları satırın ortasında '+r.chev);assert(r.mainChev.length>=8&&r.mainChev.every(x=>x[0]<=1&&x[1]===r.mainChev[0][1]),'ayar okları ortada ve aynı kenar boşluğunda '+JSON.stringify(r.mainChev));
assert.deepStrictEqual(r.reset,[false,true,20,1.6,'normal','system',true,true,true,true,'blue',true,'20px'],'v774 görünümü sıfırla: vazgeçince değişmez; onaylayınca yalnız görünüm standart ölçüye döner, pencere açık kalır '+JSON.stringify(r.reset));assert.deepStrictEqual(r.big,[36,true],'v774 yazı boyutu 36 px e kadar; ders içinde sıfırlama düğmesi '+JSON.stringify(r.big));
assert(r.studyRow,'Çalışma: sözlükte Çalış düğmesi anahtarı');
assert.deepStrictEqual(r.openMode,['lesson','sent'],'metin dersi seçilen modda açılır');assert.strictEqual(r.openMode2,'read');assert.deepStrictEqual([r.pop0,r.pop1],[0,1],'coin balonu anahtarı');
assert(r.dst[0]===false&&r.dst[1]==='static'&&r.dst[2]==='0px'&&r.dst[3]&&r.dst[4]==='44px','Çalış düğmesi: ok düğmenin içinde, 44 px dokunma alanı '+r.dst);
assert.deepStrictEqual(r.flags,['1','2'],'kelime penceresinde yalnız kırmızı ve sarı bayrak');assert.strictEqual(r.bar,0,'seçim çubuğunda Kontrol edildi yok');
assert(!errs.length,errs.join());console.log('OK lesson-settings-v767');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
