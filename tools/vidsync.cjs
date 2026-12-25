// v936: hazır video–yazı eşlemesi üretir (vidsync/<dil>/<lqid>.json + vidsync/index.js).
// Ders: depo paketindeki ders nesnesi {lqid, sents, ts, dur, au}; altyazı: videonun KENDİ altyazısı [[baş sn, bit sn, metin], …].
// Kullanım:  node tools/vidsync.cjs <dil> <ders.json> <altyazı.json> [videoKimliği]     (tek ders)
//            node tools/vidsync.cjs --index                                              (yalnız index.js'i klasörden yeniden kur)
// Telefon aynı eşleyiciyi (videomap.js lxVidMatch) kullanır; burada üretilen c[] cümle başına videodaki başlangıç anıdır.
const fs=require('fs'),path=require('path'),vm=require('vm'),root=path.join(__dirname,'..');
const ctx={};ctx.window=ctx;vm.createContext(ctx);
const lq=fs.readFileSync(path.join(root,'lingqlib.js'),'utf8'),cut=(a,b)=>lq.slice(lq.indexOf(a),lq.indexOf(b));
vm.runInContext(fs.readFileSync(path.join(root,'videomap.js'),'utf8')+'\n'+cut('function lqTsOf','// Paketteki ders bilgisinden')+';globalThis.T={lxVidMatch,lxVidAnch,lxVidMapId:(l,id)=>String((LX_VIDMAP[l]||{})[id]||"").replace("~",""),lqCues}',ctx);
const T=ctx.T,STAMP=1;
function bake(l,L,caps,vid){vid=vid||T.lxVidMapId(l,L.lqid);if(!vid)throw new Error('videomap.js içinde bu dersin videosu yok: '+l+':'+L.lqid);
 const r=T.lqCues(L.sents||[],L.ts||[],+L.dur||0);if(!r)throw new Error('dersin cümlesi yok');const rows=r.cues,C=caps.map(c=>Array.isArray(c)?{a:+c[0],z:+c[1],t:c[2]}:c).filter(c=>c.t);
 const m=T.lxVidMatch(rows,C);const c=m.at.map(v=>v==null?null:+v.toFixed(2));
 // sıra bozan tek tük değerler boş bırakılır (telefon komşularından doldurur)
 let last=-1;for(let i=0;i<c.length;i++){if(c[i]==null)continue;if(c[i]<last)c[i]=null;else last=c[i]}
 return{ratio:+m.ratio.toFixed(3),need:m.need,real:!r.est&&!!L.au,out:{v:vid,n:rows.length,c,e:+C[C.length-1].z.toFixed(2),...(r.est?{}:{t:rows.map(q=>q.a)})},rows}}
function index(){const dir=path.join(root,'vidsync'),o={};for(const l of fs.readdirSync(dir)){const d=path.join(dir,l);if(!fs.statSync(d).isDirectory())continue;for(const f of fs.readdirSync(d)){if(!/\.json$/.test(f))continue;(o[l]=o[l]||{})[f.replace(/\.json$/,'')]=STAMP}}
 // unsure.json: videosu açılmayan ya da altyazısız olup süresi ses kaydını tutmayan dersler → 0 (ses kaydıyla açılır)
 const uf=path.join(dir,'unsure.json');if(fs.existsSync(uf))for(const k of JSON.parse(fs.readFileSync(uf,'utf8'))){const[l,i]=k.split(':');o[l]=o[l]||{};if(!o[l][i])o[l][i]=0}
 fs.writeFileSync(path.join(dir,'index.js'),'// tools/vidsync.cjs üretir; elle değiştirme. dil → LingQ ders kimliği → sürüm damgası (dosya: vidsync/<dil>/<kimlik>.json)\nconst LX_VIDSYNC='+JSON.stringify(o)+';\n');return o}
module.exports={bake,index};
if(require.main===module){const a=process.argv.slice(2);if(a[0]==='--index'){const o=index();console.log(Object.entries(o).map(([l,v])=>l+':'+Object.keys(v).length).join(' '));process.exit(0)}
 const[l,lf,cf,vid]=a,L=JSON.parse(fs.readFileSync(lf,'utf8')),caps=JSON.parse(fs.readFileSync(cf,'utf8')),b=bake(l,L,caps,vid);
 if(b.need<3||b.ratio<.6){console.error('TUTMADI oran '+b.ratio);process.exit(2)}
 fs.mkdirSync(path.join(root,'vidsync',l),{recursive:true});fs.writeFileSync(path.join(root,'vidsync',l,L.lqid+'.json'),JSON.stringify(b.out));index();
 console.log('oran',b.ratio,'cümle',b.out.n,'eşleşen',b.out.c.filter(v=>v!=null).length);b.rows.forEach((r,i)=>console.log(String(i).padStart(3),String(r.a).padStart(7),String(b.out.c[i]).padStart(7),r.t.slice(0,60)))}
