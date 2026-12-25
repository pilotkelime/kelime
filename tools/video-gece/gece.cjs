// Gece video–yazı senkron ölçümü (zamanlı görev 'Video ve altyazı senkronu Lexora'). Kayıt: tools/video-gece/kayit.json
// {format, dersler:{'en:123':'tamam'|'metin'|'altyok'|'kapali'|'yanityok'|'sure'}, deneme:{ders:kaç kez}, buyuk:[indirilemeyen paket kimlikleri], ses:{denetlenen paket: tarih}}
// Kural (Pilot 25.12.2026): 'tamam' ders BİR DAHA ÖLÇÜLMEZ.
//   node gece.cjs sira <katalog.json> [ders=300] [paket=4]   → indirilecek paketler (Drive kimliği) + is.json planı
//   node gece.cjs atla <paketKimliği>                        → 10 MB'tan büyük/indirilemeyen paketi listeden çıkar
//   node gece.cjs hazirla <klasör> <işKimliği> <çıktı.json>  → klasördeki <paketKimliği>.json dosyalarından iş listesi; ses zamanlarını da denetler
//   node gece.cjs isle <klasör> <iş.json> <sonuç dosyası…>   → vidsync/ dosyalarını yazar, kaydı günceller
//   node gece.cjs durum <katalog.json>
const fs=require('fs'),path=require('path'),vm=require('vm'),root=path.join(__dirname,'..','..'),KF=path.join(__dirname,'kayit.json');
const V=require('../vidsync.cjs');
const ctx={};ctx.window=ctx;vm.createContext(ctx);const lq=fs.readFileSync(path.join(root,'lingqlib.js'),'utf8'),a0=lq.indexOf('function lqTsOf'),a1=lq.indexOf('// Paketteki ders bilgisinden');
vm.runInContext(fs.readFileSync(path.join(root,'videomap.js'),'utf8')+'\n'+lq.slice(a0,a1)+';globalThis.T={M:LX_VIDMAP,lqCues}',ctx);
const {M,lqCues}=ctx.T;
const kayit=()=>JSON.parse(fs.readFileSync(KF,'utf8')),yaz=K=>{const s={};Object.keys(K.dersler).sort().forEach(k=>s[k]=K.dersler[k]);K.dersler=s;fs.writeFileSync(KF,JSON.stringify(K,null,0).replace(/,"(?=\w\w:)/g,',\n"')+'\n')};
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const code=w=>{let h=0x811c9dc5;for(let i=0;i<w.length;i++){h^=w.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}h=(h^(h>>>24))&0xffffff;return AB[h>>18]+AB[(h>>12)&63]+AB[(h>>6)&63]+AB[h&63]};
const norm=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[’`]/g,"'").replace(/\([^)]*\)|\[[^\]]*\]/g,' ').match(/[\p{L}\p{N}']+/gu)||[];
const ytid=u=>(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(String(u||''))||[])[1]||'';
const mapId=(l,id)=>String((M[l]||{})[id]||'').replace('~','');
// sırada: hiç ölçülmemiş ya da yanıt alınamamış (en çok 3 deneme) videolu dersler
const kalan=(kat,K)=>{const R=[];for(const c of kat.courses)for(const x of c.les){const k=c.l+':'+x[0];if(x[3]!==2&&!mapId(c.l,x[0]))continue;const s=K.dersler[k];if(s&&!(s==='yanityok'&&(K.deneme[k]||0)<3))continue;if(K.buyuk.includes(c.p))continue;R.push({k,p:c.p,l:c.l})}return R};
const dersler=dir=>{const o={};for(const f of fs.readdirSync(dir)){if(!/\.json$/.test(f))continue;const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));for(const c of d.courses||[])for(const L of c.lessons||[])if(L.lqid)o[c.l+':'+L.lqid]={l:c.l,L,p:f.replace(/\.json$/,'')}}return o};
const satirlar=x=>{const r=lqCues(x.L.sents||[],x.L.ts||[],+x.L.dur||0);return r&&{real:!r.est,rows:r.cues}};
const cmd={
 durum(kf){const K=kayit(),R=kalan(JSON.parse(fs.readFileSync(kf,'utf8')),K),c={};Object.values(K.dersler).forEach(s=>c[s]=(c[s]||0)+1);const l={};R.forEach(r=>l[r.l]=(l[r.l]||0)+1);console.log(JSON.stringify({kayit:c,kalan:R.length,dil:l,buyukPaket:K.buyuk.length}))},
 sira(kf,nd=300,np=4){const K=kayit(),R=kalan(JSON.parse(fs.readFileSync(kf,'utf8')),K),by={};R.forEach(r=>(by[r.p]=by[r.p]||[]).push(r.k));const P=Object.entries(by).sort((a,b)=>b[1].length-a[1].length);let n=0;const pk=[];for(const[p,k]of P){if(pk.length>=+np||n>=+nd)break;pk.push(p);n+=k.length}if(!pk.length){console.log('bitti');return}console.log('kalan',R.length);pk.forEach(p=>console.log('paket',p,by[p].length,'ders'))},
 atla(p){const K=kayit();if(!K.buyuk.includes(p))K.buyuk.push(p);yaz(K);console.log('atlandı',p)},
 hazirla(dir,id,out,nd=300){const K=kayit(),D=dersler(dir),J=[];let at=0;for(const k in D){const x=D[k],s=K.dersler[k];if(s&&!(s==='yanityok'&&(K.deneme[k]||0)<3))continue;const v=mapId(x.l,x.L.lqid)||ytid(x.L.yt);if(!v)continue;const r=satirlar(x);if(!r||r.rows.length<3){K.dersler[k]='metin';at++;continue}if(J.length>=+nd)continue;J.push({k,v,l:x.l,real:r.real?1:0,a:r.rows.map(q=>r.real?+q.a.toFixed(2):0),r:r.rows.map(q=>norm(q.t).map(code).join(''))})}
  fs.writeFileSync(out,JSON.stringify(J));
  // sesli derslerin cümle zamanları: hiç yok / geriye gidiyor / dersten uzun (sesin kendisi dinlenmez)
  const S={yok:[],geri:[],uzun:[]};let n=0;for(const k in D){const x=D[k];if(!x.L.au||K.ses[x.p])continue;n++;const r=satirlar(x);if(!r||!r.real){S.yok.push(k);continue}const raw=(x.L.ts||[]).map(z=>Array.isArray(z)?+z[0]:NaN).filter(Number.isFinite);if(raw.some((v,i)=>i&&v<raw[i-1]-.5))S.geri.push(k);const mx=Math.max(...r.rows.map(q=>q.a));if(+x.L.dur&&mx>+x.L.dur+5)S.uzun.push(k)}
  for(const p of new Set(Object.values(D).map(x=>x.p)))if(!K.ses[p])K.ses[p]=id;K.sesBulgu=K.sesBulgu||{};for(const t in S)if(S[t].length)K.sesBulgu[t]=[...new Set([...(K.sesBulgu[t]||[]),...S[t]])];yaz(K);
  console.log('iş',J.length,'metni kısa',at,'| sesli ders',n,'zamanı yok',S.yok.length,'geri giden',S.geri.length,'dersten uzun',S.uzun.length)},
 isle(dir,isf,...fs_){const K=kayit(),D=dersler(dir),IS=Object.fromEntries(JSON.parse(fs.readFileSync(isf,'utf8')).map(x=>[x.k,x])),R={},P={};let tx=fs_.map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\\"/g,'"');
  for(const m of tx.matchAll(/DERS (\w\w)\/(\d+) (hata|sabit|basamak|cumle) ([^"\\\n]+)/g)){const k=m[1]+':'+m[2];if(!IS[k])continue;const a=m[4].trim().split(' ');if(m[3]==='cumle'){(P[k]=P[k]||{n:+a[0],e:+a[1],s:+a[2],q:[]}).q[+a[3]]=a[4]}else R[k]={t:m[3],a}}
  const c={tamam:0,esleme:0,hata:0,bozuk:[]};const st=(k,s)=>{K.dersler[k]=s;if(s==='tamam')delete K.deneme[k]};
  const bak=(k,at,e)=>{const x=IS[k],r=at.map((v,i)=>v==null||!x.real?null:Math.abs(v-x.a[i])).filter(v=>v!=null),uyum=r.length>=3&&r.filter(v=>v<1.5).length/r.length>=.9,harita=!!mapId(x.l,k.slice(3));st(k,'tamam');c.tamam++;if(uyum&&!harita)return;
   const f=path.join(root,'vidsync',x.l,k.slice(3)+'.json');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,JSON.stringify({v:x.v,n:at.length,c:at,e,...(x.real?{t:x.a}:{})}));c.esleme++};
  for(const k in P){const p=P[k],x=IS[k],q=Array.from(p.q,z=>z||'').join('.').split('.');let u=0,sum=0,bad=q.length!==p.n||p.n!==x.a.length,last=-1;const at=q.map((t,i)=>{if(t==='x')return null;const d=parseInt(t,36);if(!Number.isFinite(d))bad=true;u+=d;sum=(sum+u*(i%13+1))%999983;return +(u/20).toFixed(2)});if(bad||sum!==p.s){c.bozuk.push(k);continue}for(let i=0;i<at.length;i++){if(at[i]==null)continue;if(at[i]<last)at[i]=null;else last=at[i]}bak(k,at,p.e)}
  for(const k in R){const{t,a}=R[k],x=IS[k];if(t==='hata'){const e=a[0];c.hata++;st(k,/^low/.test(e)?'metin':/^no(tracks|lang|caps)/.test(e)?'altyok':/^play/.test(e)?'kapali':'yanityok');if(K.dersler[k]==='yanityok')K.deneme[k]=(K.deneme[k]||0)+1;continue}
   if(+a[0]!==x.a.length){c.bozuk.push(k);continue}const B=t==='sabit'?[[0,+a[2]]]:a[2].split(',').map(s=>s.split('/').map(Number));bak(k,x.a.map(v=>{let d=B[0][1];for(const s of B)if(v>=s[0])d=s[1];return Math.max(0,+(v+d).toFixed(2))}),+a[1])}
  yaz(K);V.index();console.log('işlenen',Object.keys(R).length+Object.keys(P).length,'/',Object.keys(IS).length,JSON.stringify(c))}
};
const[c,...a]=process.argv.slice(2);if(!cmd[c]){console.error('komutlar: '+Object.keys(cmd).join(' '));process.exit(1)}cmd[c](...a);
