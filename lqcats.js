// LingQ tarzı kategoriler: kurs/ders etiketleri ve başlıktan otomatik kategori. Kullanıcının elle verdiği kategoriye (c.cat) dokunulmaz.
(function(){
const RULES=[
 ['Podcast',/podcast|6\s?min|bbc|radio|episode/i],
 ['Hikâye',/stor(y|ies)|fiction|tale|novel|mini stor|kurgu|hikaye|hikâye|big city small world/i],
 ['Haber',/news|haber|headline|gündem|gundem|current/i],
 ['Bilim ve Teknoloji',/scien|tech|bilim|space|physics|biolog|health|medic|brain|ai\b|research|makale/i],
 ['Dil Öğrenme',/language|learning|learn english|tips|shadow|grammar|vocab|pronunc|kelime|dil öğren/i],
 ['Havacılık ve Askerî',/aviation|aircraft|flight|pilot|nato|military|havac|uçak|ucak|askeri|askerî/i],
 ['İş ve Kariyer',/business|career|work|job|iş |is ingiliz|management|interview|office/i],
 ['Günlük Konuşma',/conversation|dialog|daily|speaking|sohbet|konuş|konus|everyday|easy english|street/i],
 ['Kültür ve Yaşam',/culture|travel|history|life|food|britain|great britain|art|music|sport|fun|ilginç|ilginc|eğlen/i]];
window.lqCatOf=function(c){const ls=(typeof lessonsOf==='function'?lessonsOf(c.id):[]).map(z=>z[0]);const tags=new Set();ls.slice(0,40).forEach(t=>(t.tg||[]).forEach(z=>tags.add(String(z).toLowerCase())));(c.tags||[]).forEach(z=>tags.add(String(z).toLowerCase()));
 const hay=(c.n||'')+' '+(c.desc||'')+' '+[...tags].join(' ');for(const[n,re]of RULES)if(re.test(hay))return n;
 if(ls.length&&ls.filter(t=>t.yt).length>=ls.length/2)return'Video';return''};
// v786: depo kategorisi — yalnız paketteki bilgiden (kurs adı, açıklama, LingQ etiketleri, ders etiketleri). Almanca/İngilizce/Rusça aynı kural.
const DEPO_RULES=[
 ['Çocuk',/\bkids?\b|children|kinder|märchen|maerchen|fairy|сказк|детск/i],
 ['Kitaplar',/\bbooks?\b|audiobook|hörbuch|hoerbuch|hörbücher|librivox|literatur|classics?\b|novel|roman\b|poetry|gedicht|kafka|sherlock|conan doyle|kurzgeschicht|short stor|книг|рассказ/i],
 ['Haber',/\bnews\b|nachrichten|tagesschau|haber|headline|aktuell|новост/i],
 ['Podcast',/podcast|radio\b|episode|folge\b|подкаст/i],
 ['Dil Öğrenme',/grammar|grammatik|pronunc|aussprache|language|deutsch lernen|learn german|learn english|vocab|wortschatz|graded|beginner|anfänger|anfaenger|a1\b|a2\b|b1\b|b2\b|lesson|lektion|грамматик/i],
 ['Bilim ve Teknoloji',/scien|wissenschaft|tech|bilim|space|physi|biolog|ecolog|umwelt|health|gesundheit|medi[cz]|brain|research|наук/i],
 ['Tarih ve Politika',/histor|geschichte|politi|krieg|\bwar\b|истори|политик/i],
 ['İş ve Kariyer',/business|career|karriere|beruf|wirtschaft|finan|job\b|management|interview|бизнес/i],
 ['Müzik',/\bsongs?\b|music|musik|lieder?\b|lyrics|песн/i],
 ['Eğlence',/entertain|unterhaltung|sitcom|humor|funny|comedy|film|movie|serie\b|series|horror|detective|krimi/i],
 ['Günlük Konuşma',/conversation|dialog|gespräch|gespraech|daily|alltag|speaking|everyday|street|easy german|разговор/i],
 ['Kültür ve Yaşam',/culture|kultur|travel|reise|life|leben|food|essen|germany|deutschland|österreich|schweiz|art\b|kunst|sport|lifestyle|культур/i]];
window.lqCatOfTags=function(C){const tags=new Set();(C.tags||[]).forEach(z=>tags.add(String(z).toLowerCase()));(C.lessons||[]).slice(0,40).forEach(t=>(t.tags||[]).forEach(z=>tags.add(String(z).toLowerCase())));
 const strong=(C.n||'')+' '+[...tags].join(' ');for(const[n,re]of DEPO_RULES)if(re.test(strong))return n;const weak=C.desc||'';for(const[n,re]of DEPO_RULES)if(re.test(weak))return n;
 const ls=C.lessons||[];if(ls.length&&ls.filter(t=>t.yt).length>=ls.length/2)return'Video';return'Diğer'};
window.lqAutoCats=function(force){let n=0;for(const c of D.courses||[]){if(c.cat&&!c.catAuto)continue;if(c.cat&&!force)continue;const k=lqCatOf(c);if(k&&c.cat!==k){c.cat=k;c.catAuto=1;n++}}if(n)save();return n};
window.lqAutoCatsBtn=function(){const n=lqAutoCats(true);toast(n?n+' kurs kategorilendi':'Yeni kategori atanacak kurs yok');draw()};
// içe aktarmadan sonra otomatik uygula
const w=()=>{if(typeof importPackData!=='function'||importPackData.__cat)return;const o=importPackData;const f=function(){const r=o.apply(this,arguments);try{lqAutoCats()}catch(e){}return r};f.__cat=1;window.importPackData=importPackData=f};
w();addEventListener('load',()=>{w();setTimeout(w,500)});
})();
