// Günlük çalışır (GitHub Actions): feeds/voa.json (VOA Learning English, kamu malı), feeds/bbc.json (BBC RSS: yalnız başlık+özet+bağlantı, makale metni DEPOLANMAZ), feeds/wikinews-de.json (Almanca Wikinews, CC BY 2.5).
// Lexora bunu aynı adresten (CORS sorunu olmadan) okur. Yeni kaynak eklemek için SOURCES listesine satır ekle.
import fs from 'node:fs';
export const SOURCES=[
 {id:'voa',lang:'en',name:'VOA Learning English',lic:'Public domain (VOA / US gov)',feeds:[
  'https://learningenglish.voanews.com/api/zyygqpl-vomx-tpetrbqm','https://learningenglish.voanews.com/api/zbmroml-vomx-tpeqboo_',
  'https://learningenglish.voanews.com/api/ztmp_l-vomx-tpek-__','https://learningenglish.voanews.com/api/zyk-il-vomx-tpetpqqm',
  'https://learningenglish.voanews.com/api/zkm-qem$-o','https://learningenglish.voanews.com/api/']}];
const dec=s=>String(s||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;|&#0?39;/g,"'").replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
const txt=h=>dec(String(h||'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
const tag=(x,t)=>{const m=x.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>','i'));return m?m[1]:''};
export function parseRss(xml){const out=[];for(const m of String(xml).matchAll(/<item>([\s\S]*?)<\/item>/gi)){const x=m[1];const link=txt(tag(x,'link'))||txt(tag(x,'guid'));if(!/^https:\/\//.test(link))continue;
 const enc=(x.match(/<enclosure[^>]+url="([^"]+)"[^>]*type="([^"]+)"/i)||[]);const th=(x.match(/<media:thumbnail[^>]*url="([^"]+)"/i)||[])[1]||'';out.push({title:txt(tag(x,'title')),desc:txt(tag(x,'description')),link,date:txt(tag(x,'pubDate')),img:enc[2]&&enc[2].startsWith('image')?enc[1]:th,au:enc[2]&&enc[2].startsWith('audio')?enc[1]:'',cat:txt(tag(x,'category'))})}return out}
export function articleText(html){const h=String(html);const i=h.search(/class="wsw"/i);const part=i>=0?h.slice(i,i+60000):h;const ps=[];for(const m of part.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)){const t=txt(m[1]);if(t.length>40&&!/^(Related|Words in This Story|Quiz|Hello! |We want to hear)/i.test(t))ps.push(t)}
 const au=(h.match(/https:\/\/[^"'\s<>]+\.mp3/i)||[''])[0];return{text:ps.join('\n\n').slice(0,6000),au}}
async function get(u){const r=await fetch(u,{headers:{'User-Agent':'Mozilla/5.0 (LexoraFeedBot)','Accept':'*/*'}});if(!r.ok)throw new Error(u+' '+r.status);return r.text()}

async function getJ(u){return JSON.parse(await get(u))}
async function voa(){const S=SOURCES[0],all=[],seen=new Set();for(const f of S.feeds){let xml;try{xml=await get(f)}catch(e){console.log('feed fail',f,e.message);continue}for(const it of parseRss(xml).slice(0,12)){if(seen.has(it.link))continue;seen.add(it.link);all.push({...it,src:S.id,lang:S.lang,name:S.name,lic:S.lic})}}
 all.sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));const top=all.slice(0,40);
 for(const it of top){try{const a=articleText(await get(it.link));it.text=a.text;if(!it.au&&a.au)it.au=a.au}catch(e){console.log('article fail',it.link,e.message);it.text=''}if(!it.text||it.text.length<200)it.text=it.desc||''}
 return top.filter(it=>it.text&&it.text.length>=400&&!/^Learning English Podcast$/i.test(it.title))}
export const BBC=['https://feeds.bbci.co.uk/news/rss.xml','https://feeds.bbci.co.uk/news/world/rss.xml','https://feeds.bbci.co.uk/news/technology/rss.xml','https://feeds.bbci.co.uk/news/science_and_environment/rss.xml','https://feeds.bbci.co.uk/news/health/rss.xml','https://feeds.bbci.co.uk/news/business/rss.xml'];
async function bbc(){const seen=new Set(),out=[];for(const f of BBC){let xml;try{xml=await get(f)}catch(e){console.log('bbc fail',f,e.message);continue}const cat=(f.match(/news\/([a-z_]+)\/rss/)||[,'top'])[1];for(const it of parseRss(xml).slice(0,8)){const link=it.link.split('?')[0];if(seen.has(link))continue;seen.add(link);out.push({title:it.title,desc:it.desc.slice(0,220),link,date:it.date,cat,img:it.img,name:'BBC News'})}}
 out.sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));return out.slice(0,30)}
async function wikinews(lang,cat){const base='https://'+lang+'.wikinews.org/w/api.php',out=[];let j;try{j=await getJ(base+'?action=query&list=categorymembers&cmtitle='+encodeURIComponent(cat)+'&cmprop=title|timestamp&cmsort=timestamp&cmdir=desc&cmnamespace=0&cmlimit=15&format=json')}catch(e){console.log('wikinews list fail',e.message);return out}
 for(const m of (j.query&&j.query.categorymembers)||[]){try{const r=await getJ(base+'?action=query&prop=extracts|info&explaintext=1&exsectionformat=plain&inprop=url&redirects=1&format=json&titles='+encodeURIComponent(m.title));const p=Object.values(r.query.pages)[0];let t=(p.extract||'').replace(/\n{3,}/g,'\n\n').trim();t=t.split(/\n(?:Quellen|Sources|Einzelnachweise|Weblinks|Siehe auch)\s*\n/)[0].trim().slice(0,6000);
  if(t.length>=400)out.push({title:m.title,desc:t.slice(0,160),link:p.fullurl||('https://'+lang+'.wikinews.org/wiki/'+encodeURIComponent(m.title)),date:m.timestamp,text:t,au:'',name:'Wikinews ('+lang+')',lic:'CC BY 2.5',lang})}catch(e){console.log('wikinews article fail',m.title,e.message)}}return out}
function write(name,items){if(!items.length){console.log(name,': no items; keeping previous file');return}fs.mkdirSync('feeds',{recursive:true});fs.writeFileSync('feeds/'+name,JSON.stringify({updated:new Date().toISOString(),items}));console.log('wrote',name,items.length)}
export const YT=[{h:'@bbclearningenglish',lang:'en'},{h:'@TED',lang:'en'},{h:'@TEDEd',lang:'en'},{h:'@kurzgesagt',lang:'en'},{h:'@veritasium',lang:'en'},{h:'@RealEngineering',lang:'en'},{h:'@PracticalEngineeringChannel',lang:'en'},{h:'@MentourPilot',lang:'en'},{h:'@CNN10',lang:'en'},{h:'@WendoverProductions',lang:'en'},
 {h:'@DWLearnGerman',lang:'de'},{h:'@EasyGerman',lang:'de'},{h:'@KurzgesagtDE',lang:'de'},{h:'@tagesschau',lang:'de'},{h:'@terrax',lang:'de'},{h:'@MrWissen2go',lang:'de'}];
// Kanal kimlikleri feeds/channels.json'da önbelleklenir; elle {"@kanal":"UC..."} eklenebilir. Yalnız başlık, özet ve küçük resim saklanır (video içeriği değil).
async function ytId(h,cache){if(cache[h])return cache[h];const r=await fetch('https://www.youtube.com/'+h,{headers:{'User-Agent':'Mozilla/5.0 (LexoraFeedBot)','Cookie':'CONSENT=YES+1; SOCS=CAI','Accept-Language':'en'}});const t=await r.text();const m=t.match(/"channelId":"(UC[\w-]{22})"/)||t.match(/channel_id=(UC[\w-]{22})/)||t.match(/\/channel\/(UC[\w-]{22})/);if(!m)throw new Error('kanal kimliği bulunamadı '+h);return cache[h]=m[1]}
export function parseYt(xml,lang){const ch=txt(tag((String(xml).match(/<\/link>[\s\S]*?<author>([\s\S]*?)<\/author>/i)||[,''])[1],'name'))||txt(tag(xml,'title'));const out=[];for(const m of String(xml).matchAll(/<entry>([\s\S]*?)<\/entry>/gi)){const x=m[1],id=txt(tag(x,'yt:videoId'));if(!/^[\w-]{11}$/.test(id))continue;const href=(x.match(/<link[^>]+href="([^"]+)"/i)||[])[1]||'';if(/\/shorts\//.test(href))continue;
 out.push({id,title:txt(tag(x,'title')),link:'https://www.youtube.com/watch?v='+id,date:txt(tag(x,'published')),img:(x.match(/<media:thumbnail[^>]*url="([^"]+)"/i)||[])[1]||'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg',desc:txt(tag(x,'media:description')).slice(0,400),ch,lang})}return out}
async function youtube(){let cache={};try{cache=JSON.parse(fs.readFileSync('feeds/channels.json','utf8'))}catch(e){}const out=[];
 for(const c of YT){try{const id=await ytId(c.h,cache);const xml=await get('https://www.youtube.com/feeds/videos.xml?channel_id='+id);out.push(...parseYt(xml,c.lang).slice(0,4))}catch(e){console.log('yt fail',c.h,e.message)}}
 fs.mkdirSync('feeds',{recursive:true});fs.writeFileSync('feeds/channels.json',JSON.stringify(cache,null,1));
 out.sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));return out}
async function main(){const jobs=[['youtube.json',youtube],['voa.json',voa],['bbc.json',bbc],['wikinews-de.json',()=>wikinews('de','Kategorie:Veröffentlicht')]];for(const[n,f]of jobs){try{write(n,await f())}catch(e){console.log(n,'failed',e.message)}}}
if(process.argv[1]&&process.argv[1].endsWith('fetch-feeds.mjs'))main().catch(e=>{console.error(e);process.exit(1)});
