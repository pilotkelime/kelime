// Web sayfasından ders: sayfadaki ana metni alır (reklam, menü, çerez uyarısı, yorum, ilgili haber ayıklanır),
// dili algılar, düzenlenebilir önizleme gösterir ve ders olarak ekler. Derleme adımı yok.
// Metin ayıklama: Mozilla Readability (lib/Readability.js, Apache-2.0) + kendi temizlik kuralları.
const WEB_FETCHERS=[
 {n:'doğrudan',u:u=>u,md:false},
 {n:'allorigins',u:u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u),md:false},
 {n:'corsproxy',u:u=>'https://corsproxy.io/?url='+encodeURIComponent(u),md:false},
 {n:'codetabs',u:u=>'https://api.codetabs.com/v1/proxy/?quest='+encodeURIComponent(u),md:false},
 {n:'wayback',u:u=>'https://web.archive.org/web/2id_/'+u,md:false},
 {n:'jina',u:u=>'https://r.jina.ai/'+u,md:true}
];
const WEB_LN=lxLangMap('n',{tr:'Türkçe'});
let webPending=null;

function webCharset(buf,ctype){let m=/charset=["']?([\w-]+)/i.exec(ctype||'');
 if(!m){const head=new TextDecoder('latin1').decode(buf.slice(0,2048));m=/<meta[^>]+charset=["']?([\w-]+)/i.exec(head)}
 return((m&&m[1])||'utf-8').toLowerCase()}
async function webGet(f,url,ms){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms||12000);
 try{const r=await fetch(f.u(url),{signal:ac.signal,credentials:'omit',redirect:'follow'});if(!r.ok)throw new Error('HTTP '+r.status);
  const buf=await r.arrayBuffer();let s;try{s=new TextDecoder(webCharset(buf,r.headers.get('content-type'))).decode(buf)}catch(e){s=new TextDecoder('utf-8').decode(buf)}return s}
 finally{clearTimeout(t)}}

// ---- Dil algılama (en / de / ru / tr) ----
const WEB_SW={
 en:'the and of to in is that it for with as was on are this be by at from not have'.split(' '),
 de:'der die das und ist nicht ein eine mit von zu den auch auf für im dem sich es wird sind nach bei'.split(' '),
 es:'el la los las de que y en un una es no se por con para su al del lo como más pero muy está'.split(' '),
 tr:'ve bir bu için ile de da çok olarak daha gibi ama kadar sonra olan'.split(' ')};
function webLang(text,hint){const L=text.match(/\p{L}/gu)||[];if(!L.length)return hint||'';
 {const sl=lxScriptLang(L);if(sl)return sl}
 const ws=text.slice(0,12000).toLowerCase().match(/[\p{L}']+/gu)||[],sc={};
 for(const l in WEB_SW){const set=new Set(WEB_SW[l]);sc[l]=ws.filter(w=>set.has(w)).length/Math.max(1,ws.length)}
 let best='',b=0;for(const l in sc)if(sc[l]>b){b=sc[l];best=l}
 return b>=0.04?best:((hint==='tr'||lxLangIs(hint))?hint:'')}

// ---- Başlık ----
function webTitle(t,site){t=(t||'').replace(/\s+/g,' ').trim();if(!t)return'';
 if(site&&t.toLowerCase().endsWith(site.toLowerCase())){const c=t.slice(0,t.length-site.length).replace(/[\s|–—·»:-]+$/,'');if(c.length>8)t=c}
 const parts=t.split(/\s+[|–—·»]\s+|\s+-\s+|\s+::\s+/).filter(Boolean);if(parts.length>1)t=parts.reduce((a,b)=>b.length>a.length?b:a);
 return t.length>90?t.slice(0,87).trimEnd()+'…':t}

// ---- Temizlik ----
const WEB_BAD_TAGS='script,style,noscript,iframe,object,embed,dialog,template,svg,canvas,video,audio,button,select,input,textarea,nav,aside,footer';
const WEB_BAD_RE=/(^|[\s_-])(ads?|adv|advert|advertisement|adslot|adsbygoogle|sponsor(ed)?|banner|cookies?|consent|gdpr|newsletter|subscribe|subscription|paywall|promo|popup|modal|social|share|sharing|related|recommended|comments?|outbrain|taboola|breadcrumbs?|sidebar|widget)($|[\s_-])/i;
const WEB_BAD_ROLE=/^(banner|complementary|navigation|contentinfo|dialog|alertdialog)$/;
function webPreclean(doc){if(!doc.body)return;
 doc.querySelectorAll(WEB_BAD_TAGS).forEach(e=>e.remove());
 const total=doc.body.textContent.length;
 doc.querySelectorAll('form').forEach(f=>{if(f.textContent.length<total*0.6)f.remove()}); // ASP.NET gibi sayfalar her şeyi bir form içine alır
 doc.querySelectorAll('body *').forEach(e=>{if(!doc.body.contains(e))return;
  const role=e.getAttribute('role')||'',k=(e.id||'')+' '+(typeof e.className==='string'?e.className:'')+' '+(e.getAttribute('aria-label')||'');
  if(!(WEB_BAD_RE.test(k)||WEB_BAD_ROLE.test(role)))return;
  if(e.matches('html,body,article,main')||e.querySelector('article,main')||e.textContent.length>total*0.6)return; // asıl içeriği taşıyan kapsayıcıya dokunma
  e.remove()})}
const WEB_JUNK_FULL=/^(advertisement|advertising|anzeige|werbung|реклама|sponsored|sponsored content|read more|continue reading|weiterlesen|share|share this|teilen|tweet|email|print|drucken|subscribe|sign up|newsletter|abonnieren|menu|search|skip to (main )?content|related articles?|related stories|more stories|comments?|kommentare|читайте также|подписаться|поделиться|explore|site ?map|privacy policy|submit|yes|no|yes no|(?:updated )?\d+ min(?:ute)?s? read|page editor.{0,40}|responsible nasa official.{0,40}|follow nasa.{0,30}|save|follow|listen|copy link|\d+ (?:minute|hour|day|week)s? ago|teilen auf.{0,20}|compartir|suscríbete)[:.!\s]*$/i;
const WEB_JUNK_START=/^(read (more|also)|mehr zum thema|lesen sie auch|photo:|image:|bild:|foto:|getty images|©|copyright|all rights reserved|we use cookies|diese website verwendet|wir verwenden cookies|accept (all )?cookies|by (continuing|using) (to )?(this )?(site|website)|sign up for|subscribe to|follow us|folgen sie uns|читайте также|фото:)/i;
// v1074 (kılavuz L34): haberin sonunda başlayan "ilgili haberler, paylaş, sayfa editörü, geri bildirim" bölümleri. Yalnız kalan kısım cümle değil de başlık ve bağlantı yığınıysa kesilir.
const WEB_TAILH=/^(?:press mentions?|in the (?:media|press)|weiterführende (?:links|informationen).*|weitere (?:links|informationen|artikel|themen).*|links|downloads?|enlaces(?: relacionados)?|más información|lee también.*|también te puede interesar.*|explore(?: more| .{0,30})?|keep exploring.*|discover (?:more|related).*|related(?: (?:terms|topics|articles|stories|content|posts|links|news))?|more (?:from|on|stories|news|about)\b.*|recommended.*|you (?:may|might) also like.*|latest (?:news|stories|articles).*|most (?:read|popular).*|share(?: this.*)?|follow(?: us| nasa)?.*|social media.*|about the author|details|last updated.*|page last updated.*|page editor.*|responsible .{0,20}official.*|was this page (?:helpful|useful).*|(?:site ?map|newsletters?|footer|comments?|tags|topics|contact us|privacy policy)|leave a (?:comment|reply).*|mehr zum thema.*|verwandte (?:artikel|themen).*|das könnte .{0,40}interessieren.*|kommentare|folgen sie uns.*|impressum|te puede interesar.*|(?:artículos|noticias) relacionad[ao]s.*|más noticias.*|comentarios|síguenos.*)\s*[:?]?$/i;
const webSent=l=>wc(l)>=7&&/[.!?…]["”’'»)\]]*$/.test(l);
function webGoodRatio(L){let g=0,n=0;for(const l of L){const c=wc(l);n+=c;if(webSent(l))g+=c}return n?g/n:0}
/* v1087: haberin bittiğini açıkça söyleyen satırlar; ardından ne gelirse gelsin kesilir (NASA -end-, ESA arşiv ve bülten) */
const WEB_ENDH=/^(?:[-–—*\s]*end[-–—*\s]+|[-–—*\s]+ends?[-–—*\s]*|#{3}|archive content\b.*|stay updated.*|(?:media|press|news) (?:contacts?|relations|inquiries|office).*|contacts?:?|(?:for (?:more|further) information,? )?please contact.*|for (?:media|press) (?:inquiries|enquiries).*|notes? (?:to|for) editors.*|pressekontakt.*|kontakt für (?:medien|journalisten).*|contacto (?:de )?prensa.*)\s*[:?]?$/i;
// v1124 (L41, Pilot 28.12 13:20: "Save, Explore More, ## …"): haberin altındaki kart yığını. Kartların açıklaması tam cümle olduğu için oran kuralı yetmiyordu: bu başlıklardan sonra gelenin en az üçte biri başlık / kısa satırsa ne kadar uzun olursa olsun kesilir.
const WEB_CARDH=/^(?:explore more|related (?:stories|articles|topics|content|news)|more on this (?:story|topic)|more from (?:the )?\p{L}[\p{L} ]{0,20}|more (?:stories|news|to explore)|most (?:read|popular|viewed)|top stories|you (?:may|might) also like|recommended(?: (?:for you|stories|articles))?|read (?:more|next)|up next|mehr zum thema|meistgelesen|das könnte (?:sie|dich) auch interessieren|weitere (?:artikel|themen|nachrichten)|más noticias|te puede interesar|lo más (?:leído|visto)|noticias relacionadas|читайте также|самое читаемое|ещё по теме)\s*[:?]?$/iu,cardL=x=>/^#{1,6}\s/.test(x)||wc(x)<7||!/[.!?…]["”’'»)\]]*$/.test(x);
window.webCardCut=function(L){let n=0;for(let i=0;i<L.length;i++){const x=String(L[i]).replace(/^[#*\s]+|[*\s]+$/g,'');if(n>=50&&WEB_CARDH.test(x)){const R=L.slice(i+1).map(z=>String(z).trim()).filter(Boolean);if(R.length>=4&&R.filter(cardL).length>=R.length/3){let k=i;while(k>1){const z=String(L[k-1]).trim();if(z&&(wc(z)>4||/[.!?…]["”’'»)\]]*$/.test(z)))break;k--}return k}}n+=wc(x)}return L.length};
window.webTailCut=function(L){L=L.slice(0,webCardCut(L));let n=0;for(let i=0;i<L.length;i++){const x0=L[i].trim();if(n>=80&&wc(x0)<=9&&WEB_ENDH.test(x0))return L.slice(0,i);const x=L[i].replace(/^[#*\s]+|[*\s]+$/g,'');if(n>=80&&wc(x)<=9&&WEB_TAILH.test(x)&&webGoodRatio(L.slice(i+1))<.5)return L.slice(0,i);n+=wc(L[i])}return L};
// v1109 (L38): fotoğraf kaynağı (Galicia.EFE, Francia. LOIC VENANCE / AFP, Portugal.AP Photo) ders metni değildir
const WEB_CRED="(?:EFE|AP|AFP|DPA|dpa|REUTERS|Reuters|ANSA|Getty|Images|Photos?|Foto|via|\\p{Lu}[\\p{Lu}'’-]{2,}|\\p{Lu}\\.)",WEB_CRE=new RegExp("([.!?…][\"”»)]?)\\s*"+WEB_CRED+"(?:[\\s\\/|,·-]+"+WEB_CRED+"){0,7}$","u"),WEB_AG=/(?:EFE|AP|AFP|DPA|dpa|REUTERS|Reuters|ANSA|Getty|Photo)/;
function webCredit(x){const m=WEB_CRE.exec(x);if(m&&(WEB_AG.test(m[0])||/^[.!?…]["”»)]?\S/.test(m[0])))return x.slice(0,m.index)+m[1];return x}
function webCleanLines(text){const out=[],seen=new Set();let prev='';
 for(let line of text.split('\n')){line=line.replace(/\s+/g,' ').trim();
  if(!line){if(out.length&&out[out.length-1]!=='')out.push('');continue}
  if(WEB_JUNK_FULL.test(line)||window.lxJunkLine&&lxJunkLine(line))continue;
  if(WEB_JUNK_START.test(line)&&wc(line)<=18)continue;
  if(/^(https?:\/\/|www\.)\S+$/i.test(line)||/^\S+@\S+\.\S+$/.test(line))continue;
  if((line.match(/ [|•·»] /g)||[]).length>=2&&wc(line)<=20)continue; // menü kırıntısı
  if(line===prev)continue;prev=line;/* v1087: aynı uzun satır (resim yazısı kartları) ikinci kez alınmaz */if(wc(line)>=8){if(seen.has(line))continue;seen.add(line)}out.push(line)}
 /* v1105 (L38): kaynakta etiket değişince yutulan cümle arası boşluk (Tierra.Cuando); adres ve kısaltmaya dokunulmaz */return webTailCut(out.map(webCredit).filter(Boolean).map(x=>x.replace(/(^|\s)([^\s@\/]*?[\p{Ll}\p{Lu}]{2}[.!?…]["”’»)]?)(?=[¿¡"“«]?\p{Lu}\p{Ll})/gu,'$1$2 '))).join('\n').replace(/\n{3,}/g,'\n\n').trim()}

// ---- Ayıklama ----
async function webLoadReadability(){if(typeof Readability==='undefined')await loadScript('lib/Readability.js')}
async function webExtractHtml(html){
 const doc=new DOMParser().parseFromString(html,'text/html');
 const htmlLang=(doc.documentElement.getAttribute('lang')||'').slice(0,2).toLowerCase();
 const title0=(doc.querySelector('meta[property="og:title"]')||{}).content||doc.title||'';
 webPreclean(doc);
 let art=null;try{await webLoadReadability();art=new Readability(doc.cloneNode(true),{charThreshold:120}).parse()}catch(e){art=null}
 let text=art&&art.content?htmlText(art.content):'';
 if(wc(text)<60){const el=doc.querySelector('article')||doc.querySelector('main')||doc.body;text=el?htmlText(el.innerHTML):''}
 text=webCleanLines(text);
 const img=((doc.querySelector('meta[property="og:image"]')||doc.querySelector('meta[name="twitter:image"]')||{}).content||'').trim();
 return{title:webTitle((art&&art.title)||title0,art&&art.siteName),text,img,lang:webLang(text,htmlLang),words:wc(text)}}
function webFromMarkdown(md){const t=(/^Title:\s*(.*)$/m.exec(md)||[])[1]||'';
 /* v1074: bağlantıdan ibaret satırlar (menü, başka haberler, sosyal medya) atılır; metin sayfanın kendi başlığından başlar */{const nk=x=>String(x).replace(/[‘’“”"'*#]/g,'').replace(/\s+/g,' ').trim().toLowerCase(),key=nk(webTitle(t)).slice(0,40);let M=md.split('\n');const h=key.length>8?M.findIndex(x=>/^\s*#{1,3}\s/.test(x)&&nk(x.replace(/\[([^\]]*)\]\([^)]*\)/g,'$1')).startsWith(key)):-1;if(h>0&&wc(M.slice(h+1).join(' '))>=60)M=[/^Title:/.test(M[0])?M[0]:'',...M.slice(h+1)];
  /* v1124: kart yığını, bağlantı satırları atılmadan ÖNCE kesilir (başlıkları bağlantıdır, atılınca yalnız açıklamaları kalırdı) */M=M.slice(0,webCardCut(M.map(x=>{const y=x.replace(/!\[[^\]]*\]\([^)]*\)/g,''),t=y.replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').trim();return t&&y!==t&&!/\p{L}/u.test(y.replace(/\[[^\]]*\]\([^)]*\)/g,''))?'## '+t:t})));
  md=M.filter(x=>{const y=x.replace(/!\[[^\]]*\]\([^)]*\)/g,''),z=y.replace(/\[[^\]]*\]\([^)]*\)/g,'');return z===y||/[\p{L}]/u.test(z)}).join('\n')}
 let s=md.replace(/^Title:.*$/m,'').replace(/^URL Source:.*$/m,'').replace(/^Published Time:.*$/m,'').replace(/^Markdown Content:\s*$/m,'')
  .replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/(\p{Ll})\[(?=\p{Ll}[^\]]* )/gu,'$1 [').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/^[ \t]*#{1,6}\s*/gm,'').replace(/^\s*[*+-]\s+/gm,'').replace(/^\s*>\s?/gm,'')
  .replace(/[*_`]{1,3}([^*_`\n]+)[*_`]{1,3}/g,'$1').replace(/^\s*\|.*\|\s*$/gm,'').replace(/^[-=*_]{3,}$/gm,'');
 const text=webCleanLines(tidy(s));const img=(/!\[[^\]]*\]\((https?:[^)\s]+)\)/.exec(md)||[])[1]||'';return{title:webTitle(t),text,img,lang:webLang(text,''),words:wc(text)}}
// Sayfada okuma parçasına ait ses dosyası var mı? og:audio, <audio>, <source>, JSON-LD contentUrl ya da düz .mp3/.m4a... bağlantısı
function webFindAudio(raw,base){const h=String(raw||'').replace(/\\\//g,'/').replace(/&amp;/g,'&'),ext='(?:mp3|m4a|aac|ogg|oga|wav)',c=[];
 const add=u=>{try{u=new URL(String(u).trim(),base).href;if(/^https:/.test(u)&&!/(?:ads?|doubleclick|adserver|beacon|pixel)[./?=_-]/i.test(u))c.push(u)}catch(e){}};
 for(const m of h.matchAll(/<meta[^>]+(?:property|name)=["']og:audio(?::url|:secure_url)?["'][^>]*content=["']([^"']+)["']/gi))add(m[1]);
 for(const m of h.matchAll(/<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']og:audio/gi))add(m[1]);
 for(const m of h.matchAll(/<audio[^>]+src=["']([^"']+)["']/gi))add(m[1]);
 for(const m of h.matchAll(/<source[^>]+src=["']([^"']+)["'][^>]*>/gi))if(/audio|\.(?:mp3|m4a|aac|ogg|oga|wav)(?:[?#]|$)/i.test(m[0]))add(m[1]);
 for(const m of h.matchAll(/"(?:contentUrl|audioUrl|audio_url|mp3|mediaUrl)"\s*:\s*"([^"]+)"/gi))if(new RegExp('\\.'+ext+'(?:[?#]|$)','i').test(m[1]))add(m[1]);
 for(const m of h.matchAll(new RegExp('(?:https?:)?//[^"\'\\s<>)\\]]+\\.'+ext+'(?:\\?[^"\'\\s<>)\\]]*)?','gi')))add(m[0].startsWith('//')?'https:'+m[0]:m[0]);
 return c[0]||''}
window.webFindAudio=webFindAudio;
async function webAudioFor(url){for(const f of WEB_FETCHERS){if(f.md)continue;try{const raw=await webGet(f,url,9000);const a=webFindAudio(raw,url);if(a)return a;if(String(raw).length>2000)return''}catch(e){}}return''}
window.webAudioFor=webAudioFor;
// v342: menü/reklam/URL/yazar-satırı kırıntılarını ayıkla (BBC gibi sitelerde sayfa üstü ve altı metne karışıyordu)
const WEB_NAVW=['Watch Live','Sign In','Sign in','Register','Home','News','Sport','Business','Technology','Health','Culture','Arts','Travel','Earth','Audio','Video','Live','Documentaries','Site search','Weather','Newsletters','Innovation','Menu','Search','iPlayer','Sounds','Future','Reel','Worklife','Science','Climate','World','Politics','In Pictures','BBC Verify','US & Canada','UK','Africa','Asia','Australia','Europe','Latin America','Middle East','Opinion','Podcasts','Magazine','Entertainment','Education','Environment','Subscribe','Log in','Login','Sign up','Skip to content','Accessibility Help','More'];
const WEB_NAVRE=new RegExp('(?:(?:^|[\\s,|·•>/])(?:'+WEB_NAVW.slice().sort((x,y)=>y.length-x.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?=$|[\\s,|·•<>/])){4,}','g');
const WEB_LEADJ=/^\s*(?:\d+\s+(?:second|minute|hour|day|week|month)s?\s+ago|(?:Updated|Published)\b[^.\n]{0,40}?\bago|Save|Share|Add as preferred on Google|Follow|Listen|Print|Email|Copy link|Comments?)\b[\s,:|·•-]*/i;
const WEB_TAILRE=/\b(?:Related topics|Related Topics|More on this story|Top Stories|Most read|Most Read|Follow BBC|BBC is not responsible|Copyright\s*©?\s*\d{4}|Get in touch|Sign up for (?:our|the)|Share this (?:page|article)|More from the BBC|Read more:|Recommended for you|You may also like|Advertisement)\b/;
function webNoise(text,title){let t=String(text||'');
 t=t.replace(/\b(?:Final URL|URL Source|Source URL)[ \t]*:[ \t]*\S+/gi,' ').replace(/^[ \t]*(?:Published Time|Markdown Content|Title)[ \t]*:[^\n]*$/gim,' ');
 t=t.replace(/(?:https?:\/\/|www\.)[^\s)>\]"']+/gi,' ');
 t=t.replace(WEB_NAVRE,' ');
 if(title){const k=title.replace(/[‘’“”"']/g,'').replace(/\s+/g,' ').trim().toLowerCase(),flat=t.replace(/[‘’“”"']/g,'');if(k.length>12){const i=flat.toLowerCase().indexOf(k.slice(0,Math.min(40,k.length)));if(i>=0&&i<700&&i===t.toLowerCase().replace(/[‘’“”"']/g,'').indexOf(k.slice(0,Math.min(40,k.length)))){const e=i+k.length,rest=t.slice(Math.min(t.length,e));if((i>8||/^\s*\n/.test(rest))&&rest.length>200)t=rest}}}
 for(let n=0;n<8&&WEB_LEADJ.test(t);n++)t=t.replace(WEB_LEADJ,'');
 // yazar/muhabir satırı: ilk cümle sonundan önceki lead içinde son "künye" işaretinden sonrası gerçek metindir
 const se=/[.!?]["”’']?(?=\s+[A-Z]|\s*\n|$)/.exec(t.slice(60)),lead=t.slice(0,se?60+se.index:0);
 if(lead&&lead.length<420){let end=-1;const re=/(?:\bBy\s+[A-Z][\w'’-]+(?:\s+[A-Z][\w'’-]+){0,2}|\b(?:[Cc]orrespondent|[Rr]eporter|[Ee]ditor|Reuters|Getty Images|Getty|PA Media|AFP|EPA|Shutterstock|BBC News|BBC Verify|Image source|Image caption|Words by)\b(?:\s+(?:and|&)\s+[A-Z][\w'’-]+(?:\s+[A-Z][\w'’-]+){0,2})?)/g;let m;while((m=re.exec(lead)))end=m.index+m[0].length;if(end>0&&end<lead.length-30)t=t.slice(end).replace(/^[\s,:|·•-]+/,'')}
 const ti=t.search(WEB_TAILRE);if(ti>120)t=t.slice(0,ti);
 return t.replace(/[ \t]{2,}/g,' ').replace(/ *\n */g,'\n').replace(/\n{3,}/g,'\n\n').trim()}
window.webNoise=webNoise;
// v354: eski/bozuk eklenmiş web derslerini onar: menü/reklam yazılarını (Watch Live Home News Sport…) kaldır
window.webCleanLesson=function(t,force){if(!t||t.yt||t.au||(t.cues&&t.cues.length)||typeof t.t!=='string')return false;const before=t.t;if(!force){WEB_NAVRE.lastIndex=0;if(!WEB_NAVRE.test(before))return false}
 const nt=webNoise(before,t.n);if(nt.length<200||nt.length>=before.trim().length-12)return false;t.t=nt;t.pg=0;delete t.trs;delete t.translations;t.mt=Date.now();return true};
window.webCleanAll=function(){let n=0;try{for(const t of D.texts)if(webCleanLesson(t))n++}catch(e){}if(n){try{DV++;save();toast('🧹 '+n+' derste menü/reklam yazıları temizlendi',4200)}catch(e){}}return n};
setTimeout(()=>{if(typeof D!=='undefined'&&window.booted)webCleanAll()},3500);

// Daha önce eklenmiş web dersinde kalan kart yığını: bir kez bakılır, temizlik kapısından (lxLesClean) geçer; kalan cümlelerin çevirisi ve kararları durur, eski metin geri alınabilir.
window.webCardOps=function(x){if(!x||typeof x.t!=='string'||!window.lxLesCleanMode||lxLesCleanMode(x)!==2||!/explore more|related |more |most |top stories|also like|recommended|read next|up next|thema|gelesen|interes|noticias|leído|читайте|читаемое|теме/i.test(x.t))return null;const L=sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),k=webCardCut(L);return k<L.length?L.slice(k).map((s,j)=>({i:k+j,k:'s',s,v:''})):null};
function webQuality(r){const parts=String(r.text||'').split(/\n+|(?<=[.!?])\s+/);let good=0,nav=0;for(const l of parts){const w=l.trim().split(/\s+/).length;if(w>=7&&/[.!?"”’']$/.test(l.trim()))good+=w;nav+=(l.match(/\b(Sign In|Watch Live|Site search|Documentaries|Newsletters|Add as preferred|Skip to)\b/g)||[]).length}return good-40*nav+(r.via&&r.via!=='jina'?30:0)}
// v340/v342: kaynaklar AYNI ANDA denenir; ilk yeterli sonuçtan sonra 2,5 sn daha beklenir ve en temiz metin seçilir
const WEB_CACHE={};
async function webFetchArticle(url,say,title){if(WEB_CACHE[url])return WEB_CACHE[url];say&&say('Sayfa alınıyor…');const errs=[],got=[];
 const one=async f=>{try{const raw=await webGet(f,url,18000);const r=f.md?webFromMarkdown(raw):await webExtractHtml(raw);r.au=webFindAudio(raw,url);
   r.text=webNoise(r.text,title||r.title);r.words=wc(r.text);
   if(r.words>=60){r.via=f.n;if(r.img){try{r.img=new URL(r.img,url).href}catch(e){r.img=''}}return r}throw new Error('metin çok kısa ('+r.words+' kelime)')}
  catch(e){errs.push(f.n+': '+(e.name==='AbortError'?'zaman aşımı':(e.message||e)));throw e}};
 const best=await new Promise((ok,no)=>{let n=WEB_FETCHERS.length,tm=null;const fin=()=>{clearTimeout(tm);got.length?ok(got.slice().sort((x,y)=>webQuality(y)-webQuality(x))[0]):no()};
  WEB_FETCHERS.forEach(f=>one(f).then(r=>{got.push(r);if(got.length===1)tm=setTimeout(fin,2500);if(--n===0)fin()},()=>{if(--n===0)fin()}))}).catch(()=>null);
 if(!best)throw new Error('Sayfadan yeterli metin alınamadı ('+errs.join('; ')+'). Metni kopyalıp "Metin yapıştır" kartına yapıştırabilirsin.');
 WEB_CACHE[url]=best;return best}

// ---- Arayüz ----
function webUrlFrom(s){const m=(s||'').match(/https?:\/\/[^\s<>"']+/i);let u=m?m[0]:(s||'').trim();
 if(!/^https?:\/\//i.test(u)&&/^[\w-]+(\.[\w-]+)+(\/|$)/.test(u))u='https://'+u;
 try{const x=new URL(u);return/^https?:$/.test(x.protocol)?x.href:''}catch(e){return''}}
async function importWebLesson(){
 const st=$('#lessonWebStatus'),out=$('#lessonWebOut'),btn=$('#lessonWebGo');if(!st||!out||!btn||btn.disabled)return;
 const url=webUrlFrom($('#lessonWebUrl').value);
 if(!url){st.textContent='Geçerli bir web adresi yapıştır.';return}
 if(typeof youtubeVideoId==='function'&&youtubeVideoId(url)&&$('#lessonYtUrl')){$('#lessonYtUrl').value=url;st.textContent='YouTube bağlantısı algılandı; videonun altyazısı alınıyor (Video sekmesi)…';window.lxSetAddTab&&window.lxSetAddTab('video');importYoutubeLesson();return}
 const ex=D.texts.findIndex(t=>t.wu===url);if(ex>=0){st.textContent='Bu sayfa zaten ders olarak kayıtlı; mevcut ders açıldı.';openL(ex);return}
 btn.disabled=true;out.innerHTML='';webPending=null;
 try{const r=await webFetchArticle(url,s=>st.textContent=s);
  webPending={url,title:r.title,via:r.via,img:r.img||'',au:r.au||''};
  const app=$('#l')?.value||lang(),det=lxLangIs(r.lang)?r.lang:app;
  const low=webGoodRatio(r.text.split('\n').filter(Boolean))<.6;
  const host=new URL(url).hostname.replace(/^www\./,'');
  const note=r.lang==='tr'?'Sayfa Türkçe görünüyor; dil olarak aşağıdan öğrendiğin dili seç.':(r.lang&&r.lang!==app&&det===r.lang?`Sayfa ${WEB_LN[r.lang]} görünüyor; ders ${WEB_LN[r.lang]} olarak eklenecek (üstteki dil seçimini değiştirmene gerek yok).`:'');
  out.innerHTML=`<div class="box lx-web-prev"><label>Ders adı<input id="lessonWebName" value="${esc(r.title||host)}"></label>
<label>Dil<select id="lessonWebLang">${[...new Set([...lxLangs(),det])].map(k=>`<option value="${k}" ${k===det?'selected':''}>${WEB_LN[k]}</option>`).join('')}</select></label>
<small class="lx-add-desc">${r.words.toLocaleString('tr')} kelime · ${esc(host)}${low?'':' · reklam ve menüler ayıklandı. Artakalan istenmeyen satırları aşağıdan silebilirsin.'}</small>${low?'<small class="lx-add-desc lx-web-low"><b>Bu sayfanın menüsü ya da başka haberleri metne karışmış olabilir. Eklemeden önce aşağıdan gereksiz satırları sil.</b></small>':''}${!low&&r.words<150?`<small class="lx-add-desc lx-web-low"><b>Bu yazı çok kısa: ${r.words} kelime.</b></small>`:''}${note?`<small class="lx-add-desc"><b>${esc(note)}</b></small>`:''}${r.au?'<small class="lx-add-desc"><b>🎧 Sayfada ses dosyası bulundu; derse eklenince indirilip Drive\'da saklanır.</b></small>':''}
<textarea id="lessonWebText" rows="10" aria-label="Sayfadan alınan metin">${esc(r.text)}</textarea>
<div class="row"><button type="button" class="lx-btn lx-btn-primary" onclick="webSave()">Ders olarak ekle</button><button type="button" class="lx-btn lx-btn-secondary" onclick="webCancel()">Vazgeç</button></div></div>`;
  st.textContent='✅ Metin alındı ('+r.via+'). Kontrol edip ekle.'}
 catch(e){st.textContent=e.message||String(e)}
 finally{btn.disabled=false}}
function webCancel(){webPending=null;const o=$('#lessonWebOut'),s=$('#lessonWebStatus');if(o)o.innerHTML='';if(s)s.textContent=''}
function webCourseFor(l){if($('#l')&&$('#l').value===l&&$('#cs'))return pickCourse(l);
 let c=D.courses.find(c=>c.l===l&&c.n==='Derslerim');if(!c){c={id:uid('c'),l,n:'Derslerim',at:Date.now()};D.courses.push(c)}return c.id}
function webSave(){const p=webPending;if(!p)return;
 const l=$('#lessonWebLang').value,txt=tidy($('#lessonWebText').value),name=$('#lessonWebName').value.trim()||p.title||'Web sayfası';
 if(wc(txt)<20){toast('Metin çok kısa; en az birkaç cümle olmalı.');return}
 const c=webCourseFor(l),first=D.texts.length,added=[];
 (p.au?[{n:name,t:txt}]:splitLong(name,txt)).forEach(x=>{const t={id:uid('t'),l,c,n:x.n,t:x.t,src:'web',wu:p.url,coverUrl:p.img||''};if(p.au){t.au=p.au;if(window.lxEstCues)lxEstCues(t)}D.texts.push(t);added.push(t)});
 webPending=null;const moved=lxLandLang(l);save();queueLessonCovers(added);queueLessonTranslations(added);added.forEach(t=>{if(t.au&&window.lxAuImportQ)lxAuImportQ(t)});
 if(!moved)toast(added.length>1?added.length+' ders eklendi':'Ders eklendi');openL(first)}

// Dosya bırakma alanı (.lx-drop): sürüklenen ilk dosya, kartın dosya girişine verilip normal içe aktarma çalıştırılır.
document.addEventListener('dragover',e=>{const d=e.target.closest&&e.target.closest('.lx-drop');if(d){e.preventDefault();d.classList.add('over')}});
document.addEventListener('dragleave',e=>{const d=e.target.closest&&e.target.closest('.lx-drop');if(d)d.classList.remove('over')});
document.addEventListener('drop',e=>{const d=e.target.closest&&e.target.closest('.lx-drop');if(!d)return;e.preventDefault();d.classList.remove('over');
 const inp=d.querySelector('input[type=file]'),fl=e.dataTransfer?[...e.dataTransfer.files]:[],f=fl[0];if(!inp||!f)return;
 const dt=new DataTransfer();(inp.multiple?fl:[f]).forEach(x=>dt.items.add(x));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}))});
