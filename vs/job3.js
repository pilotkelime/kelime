(()=>{
const OLD={};const K='lxVidsyncR3';try{OLD.R=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}const J=window.__J={R:OLD.R||{},log:[],i:0,n:0,run:false,stop:false,err:0,t0:0};
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const code=w=>{let h=0x811c9dc5;for(let i=0;i<w.length;i++){h^=w.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}h=(h^(h>>>24))&0xffffff;return AB[h>>18]+AB[(h>>12)&63]+AB[(h>>6)&63]+AB[h&63]};
const norm=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[’`]/g,"'").replace(/\([^)]*\)|\[[^\]]*\]/g,' ').match(/[\p{L}\p{N}']+/gu)||[];
// arka plandaki sekmede zamanlayıcılar saniyede bire iner; ileti kanalı kısılmaz
const sleep=ms=>new Promise(r=>{const t=performance.now()+ms,c=new MessageChannel();c.port1.onmessage=()=>{performance.now()>=t?r():c.port2.postMessage(0)};c.port2.postMessage(0)});
// videomap.js lxVidMatch ile aynı; kelimeler önceden kodlanmış
function match(rows,caps){const A=[],B=[];rows.forEach((s,i)=>{for(let k=0;k*4<s.length;k++)A.push({t:s.substr(k*4,4),i,k})});
 caps.forEach((c,i)=>{const T=norm(c.t).map(code),a=+c.a||0,b=Math.max(a,+c.z||a),d=T.length?(b-a)/T.length:0;T.forEach((t,k)=>B.push({t,i,k,s:a+d*k,d}))});
 const N=4,gr=W=>{const m=new Map();for(let i=0;i+N<=W.length;i++){const g=W[i].t+W[i+1].t+W[i+2].t+W[i+3].t;m.set(g,m.has(g)?-1:i)}return m},ga=gr(A),gb=gr(B),pr=[];
 ga.forEach((i,g)=>{if(i<0)return;const j=gb.get(g);if(j>=0)pr.push([i,j])});pr.sort((x,y)=>x[0]-y[0]);
 const tail=[],prev=[];pr.forEach((p,n)=>{let lo=0,hi=tail.length;while(lo<hi){const m=(lo+hi)>>1;if(pr[tail[m]][1]<p[1])lo=m+1;else hi=m}prev[n]=lo?tail[lo-1]:-1;tail[lo]=n});const keep=[];for(let n=tail.length?tail[tail.length-1]:-1;n>=0;n=prev[n])keep.push(pr[n]);keep.reverse();
 const mate=new Map();for(const[i,j]of keep)for(let k=0;k<N;k++)if(!mate.has(i+k))mate.set(i+k,j+k);
 const used=new Set(mate.values());[...mate.keys()].sort((a,b)=>a-b).forEach(i0=>{for(let i=i0-1,j=mate.get(i0)-1;i>=0&&j>=0&&!mate.has(i)&&!used.has(j)&&A[i].t===B[j].t;i--,j--){mate.set(i,j);used.add(j)}for(let i=i0+1,j=mate.get(i0)+1;i<A.length&&j<B.length&&!mate.has(i)&&!used.has(j)&&A[i].t===B[j].t;i++,j++){mate.set(i,j);used.add(j)}});
 const by=rows.map(()=>[]);[...mate.keys()].sort((a,b)=>a-b).forEach(i=>by[A[i].i].push([A[i],B[mate.get(i)]]));
 let need=0,hit=0;rows.forEach((s,i)=>{if(s.length>=20){need++;if(by[i].length)hit++}});
 const ex=[],at=by.map((p,i)=>{ex[i]=0;if(!p.length)return null;const[a,b]=p[0];if(a.k===0){ex[i]=b.k===0||b.d<.7?1:0;return b.s}if(a.k>4)return null;return Math.max(0,b.s-a.k*Math.min(.6,Math.max(.18,b.d||.35)))});
 return{ratio:need?hit/need:0,need,at,ex}}
const med=v=>{const s=[...v].sort((a,b)=>a-b);return s[s.length>>1]};
// gerçek zamanlı ders: fark sabit mi, birkaç basamak mı, yoksa cümle cümle mi?
function fit(a,at,ex){let P=[];a.forEach((t,i)=>{if(at[i]!=null)P.push({a:t,d:at[i]-t,x:ex[i]})});const X=P.filter(p=>p.x);if(X.length<Math.max(4,P.length*.4))return null;
 const segs=[];let cur=null;X.forEach((p,n)=>{if(!cur){cur={a:p.a,ds:[p.d]};return}const m=med(cur.ds.slice(-9));if(Math.abs(p.d-m)<=.6){cur.ds.push(p.d);return}const q=X[n+1];if(q&&Math.abs(q.d-p.d)<=.6&&Math.abs(q.d-m)>.6){segs.push(cur);cur={a:p.a,ds:[p.d]}}});if(cur)segs.push(cur);
 const S=segs.map(s=>[+s.a.toFixed(2),+med(s.ds).toFixed(2)]);if(!S.length||S.length>10)return null;S[0][0]=0;const dOf=t=>{let d=S[0][1];for(const s of S)if(t>=s[0])d=s[1];return d};
 const okX=X.filter(p=>Math.abs(p.d-dOf(p.a))<=.4).length/X.length,okP=P.filter(p=>Math.abs(p.d-dOf(p.a))<=.8).length/P.length;if(okX<.93||okP<.9)return null;return S}
async function cap1(vid,lang){const p=document.getElementById('movie_player');performance.clearResourceTimings();try{p.mute()}catch(e){}p.loadVideoById(vid);let url='',tracks=null,pick=null;
 for(let i=0;i<200;i++){await sleep(50);let s=-9;try{s=p.getPlayerState()}catch(e){}
  if(!tracks){try{const pr=p.getPlayerResponse();if(pr&&pr.videoDetails&&pr.videoDetails.videoId===vid){try{p.pauseVideo()}catch(e){}const ps=pr.playabilityStatus&&pr.playabilityStatus.status;if(ps&&ps!=='OK')return{err:'play:'+ps};
     tracks=(pr.captions?.playerCaptionsTracklistRenderer?.captionTracks||[]).map(t=>({l:t.languageCode,k:t.kind||''}));if(!tracks.length)return{err:'notracks'};
     pick=tracks.find(t=>t.l===lang&&!t.k)||tracks.find(t=>t.l.startsWith(lang)&&!t.k)||tracks.find(t=>t.l.startsWith(lang));if(!pick)return{err:'nolang:'+tracks.map(t=>t.l+(t.k?'*':'')).join(',').slice(0,50)};
     try{p.loadModule('captions')}catch(e){}p.setOption('captions','track',{languageCode:pick.l,...(pick.k?{kind:pick.k}:{})})}}catch(e){}}
  else{if(s===1||s===3){try{p.pauseVideo()}catch(e){}}
   const es=performance.getEntriesByType('resource').map(e=>e.name).filter(n=>n.includes('timedtext')&&n.includes('v='+vid));const hit=es.find(n=>{const u=new URL(n);return u.searchParams.get('lang')===pick.l&&(u.searchParams.get('kind')||'')===pick.k&&!u.searchParams.get('tlang')});if(hit){url=hit;break}
   if(i%40===39){try{p.setOption('captions','track',{});await sleep(60);p.setOption('captions','track',{languageCode:pick.l,...(pick.k?{kind:pick.k}:{})})}catch(e){}}}}
 try{p.pauseVideo()}catch(e){}if(!url)return{err:tracks?'nourl':'noresp'};const u=new URL(url);u.searchParams.set('fmt','json3');const r=await fetch(u);if(!r.ok)return{err:'http'+r.status};const tx=await r.text();if(!tx)return{err:'empty'};const j=JSON.parse(tx);const caps=[];
 (j.events||[]).filter(e=>e.segs).forEach(e=>{const a=e.tStartMs/1000,z=(e.tStartMs+(e.dDurationMs||0))/1000;if(pick.k==='asr'&&e.segs.some(s=>s.tOffsetMs)){const W=e.segs.map(s=>({t:(s.utf8||'').trim(),a:(e.tStartMs+(s.tOffsetMs||0))/1000})).filter(s=>s.t);W.forEach((w,i)=>caps.push({a:w.a,z:W[i+1]?W[i+1].a:Math.min(z,w.a+1),t:w.t}))}else{const t=e.segs.map(s=>s.utf8).join('').replace(/\s+/g,' ').trim();if(t)caps.push({a,z,t})}});
 if(!caps.length)return{err:'nocaps'};return{caps,kind:pick.k}}
async function one(L){let c=await cap1(L.v,L.l);if(c.err&&/nourl|noresp|empty|http/.test(c.err)){await sleep(1500);c=await cap1(L.v,L.l)}if(c.err)return{err:c.err};
 const m=match(L.r,c.caps),o={r:+m.ratio.toFixed(2),n:L.r.length,m:m.at.filter(v=>v!=null).length,k:c.kind?1:0,e:+c.caps[c.caps.length-1].z.toFixed(2)};
 if(m.need<3||m.ratio<.6){o.err='low';return o}
 const S=L.real?fit(L.a,m.at,m.ex):null;if(S){if(S.length===1)o.d=S[0][1];else o.o=S}else{let last=-1;o.c=m.at.map(v=>{if(v==null)return null;v=+v.toFixed(2);if(v<last)return null;last=v;return v})}return o}
J.go=async function(chunks){if(J.run)return;J.run=true;J.stop=false;J.t0=Date.now();try{for(const ch of chunks){if(J.stop)break;if(J.done&&J.done[ch])continue;const r=await fetch('https://raw.githubusercontent.com/pilotkelime/kelime/gecici-video/vs/'+ch+'.json');const LS=await r.json();J.n+=LS.length;
   for(const L of LS){if(J.stop)break;J.i++;if(J.R[L.k]&&!/nourl|noresp|empty|http|^x:/.test(J.R[L.k].err||''))continue;let o;try{o=await one(L)}catch(e){o={err:'x:'+String(e&&e.message||e).slice(0,40)}}J.R[L.k]=o;if(o.err){J.err++;if(/http4|empty/.test(o.err)){J.bad=(J.bad||0)+1;if(J.bad>=6){J.log.push('durdu: art arda '+o.err);J.stop=true}}}else J.bad=0;J.last=L.k;if(J.i%100===0)try{localStorage.setItem(K,JSON.stringify(J.R))}catch(e){}await sleep(250)}
   (J.done=J.done||{})[ch]=1}}catch(e){J.log.push('hata '+String(e&&e.message||e).slice(0,80))}J.run=false;J.end=Date.now();try{localStorage.setItem(K,JSON.stringify(J.R))}catch(e){J.log.push('kayit '+e)}};
J.match=match;J.fit=fit;J.code=code;J.norm=norm;J.one=one;J.cap1=cap1;
J.sum=()=>{const V=Object.values(J.R),c={tot:V.length,d:0,d0:0,o:0,c:0,err:0,cues:0,asr:0},E={};V.forEach(o=>{if(o.err){c.err++;const k=o.err.replace(/:.*/,'');E[k]=(E[k]||0)+1;return}if(o.k)c.asr++;if('d'in o){c.d++;if(Math.abs(o.d)<.25)c.d0++}else if(o.o)c.o++;else{c.c++;c.cues+=o.c.length}});return JSON.stringify({i:J.i,n:J.n,run:J.run,stop:J.stop,last:J.last,sec:Math.round(((J.end||Date.now())-J.t0)/1000),...c,E,log:J.log.slice(-3)})};
})();;(async()=>{const J=window.__J;await J.go(['r0']);let D={};try{D=JSON.parse(localStorage.getItem('lxVidsyncD')||'{}')}catch(e){}window.__D=D;const L=await(await fetch('https://raw.githubusercontent.com/pilotkelime/kelime/gecici-video/vs/durall.json')).json();const p=document.getElementById('movie_player'),z=ms=>new Promise(r=>{const t=performance.now()+ms,c=new MessageChannel();c.port1.onmessage=()=>{performance.now()>=t?r():c.port2.postMessage(0)};c.port2.postMessage(0)});let n=0;for(const[k,v,d]of L){if(D[k])continue;let o=null;p.mute();p.loadVideoById(v);for(let i=0;i<40;i++){await z(150);try{const pr=p.getPlayerResponse();if(pr&&pr.videoDetails&&pr.videoDetails.videoId===v){o=[+pr.videoDetails.lengthSeconds,pr.playabilityStatus.status];p.pauseVideo();break}if(i>15&&pr&&pr.playabilityStatus&&pr.playabilityStatus.status!=='OK'){o=[0,pr.playabilityStatus.status];break}}catch(e){}}D[k]=o?[...o,d]:[0,'?',d];if(++n%10===0)localStorage.setItem('lxVidsyncD',JSON.stringify(D));await z(200)}localStorage.setItem('lxVidsyncD',JSON.stringify(D));window.__Dok=1})();