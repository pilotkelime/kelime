// v1146 (Pilot 28.12 16:21–16:22, kılavuz O80): KONUĞUN DERSİNİ SAHİBİN AJANI HAZIRLAR, günde en çok 5 ders.
// İstek konuğun KENDİ Drive'ında, "Lexora Ders İstekleri" klasöründedir ve sahibe yalnız okuma izniyle paylaşılır (uygulamanın drive.file izni sahibin klasörüne yazamaz). Cevap sahibin "Konuk Ders Cevapları"
// klasöründedir; konuk onu yalnız okur (lxGuest.dir.cevap). Sahibin öteki otomasyon klasörleri konuğa açılmaz. Sunucu (/r/fire) isteği yapanın kayıtlı konuk ve dosyanın sahibi olduğunu denetler, ajana yalnız dosya kimliklerini verir.
// Hazırlık konuğun kendi dersinde saklanır (x.hz, O77). Kart, resim, bayrak ve hata bildirimi bu yoldan gitmez.
(function(){
const MAX=5,KL='lexora-konuk-istek',A3=3*864e5,A='https://www.googleapis.com/drive/v3/files';
const P=()=>lxCumAnlam.st(),day=()=>{const d=new Date(Date.now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},Q=()=>{const p=P();if(!p.gq||p.gq.d!==day())p.gq={d:day(),ids:[]};return p.gq};
const on=()=>typeof lxGuest==='function'&&lxGuest()&&typeof lxG!=='undefined'&&lxG.has(lxG.SCOPES[1])&&lxG.has(lxG.SCOPES[2]);
// Dersin gönderilmesine izin var mı: bugünkü hak ya da başlamış dersin kalan parçası
const may=x=>!!P().pos[x.id]||Q().ids.length<MAX;
const count=x=>{if(!P().pos[x.id])Q().ids.push(x.id)};
async function owner(){const t=await lxDriveRoTok(false),r=await fetch(A+'/'+lxGuest.dir.soz+'?fields=owners(emailAddress)',{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);const m=((await r.json()).owners||[])[0];if(!m||!m.emailAddress)throw new Error('Depo sahibi okunamadı');return m.emailAddress}
let dP=null;
async function dirs(t){return dP=dP||(async()=>{const id=await lxDrvTx.mkdir(t,'kistek','Lexora Ders İstekleri');if(localStorage.getItem(KL)!==id){await lxDrv.fapi(t,A+'/'+id+'/permissions?sendNotificationEmail=false&fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({type:'user',role:'reader',emailAddress:await owner()})});localStorage.setItem(KL,id)}return{out:id,inn:lxGuest.dir.cevap}})().catch(e=>{dP=null;throw e})}
// Gönderilen dosyalar: P.gf[parti]={id,k:'a'|'g',at,h}
const rec=(b,id,k,h)=>{const p=P();(p.gf=p.gf||{})[k+b]={id,k,at:Date.now(),...(h?{h}:{})}};
function open(){const p=P(),G=(typeof D!=='undefined'&&D.gramPrep)||{},o=[];for(const[b,f]of Object.entries(p.gf||{})){if(Date.now()-f.at<A3&&(f.k==='a'?!!p.wait[b.slice(1)]:(f.h||[]).some(h=>(G.got||{})[h]==null)))o.push([b,f])}return o.sort((a,b)=>b[1].at-a[1].at)}
const jobs=()=>open().slice(0,6).map(z=>z[1].id);
// Cevabı alınan ya da eskiyen istek dosyası konuğun kendi Drive'ında çöpe gider
async function sweep(){const p=P(),L=new Set(open().map(z=>z[0]));for(const b of Object.keys(p.gf||{})){if(L.has(b))continue;try{const t=await lxDrv.ftok(false);await lxDrv.fapi(t,A+'/'+p.gf[b].id+'?fields=id',{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{"trashed":true}'})}catch(e){if(!/Drive yanıtı 404/.test(e.message))return}delete p.gf[b];try{save()}catch(e){}}}
let told='';const full=x=>on()&&!may(x)&&!lxCumAnlam.flying(P(),x.id),tell=()=>{if(told===day())return;told=day();toast('Bugünkü '+MAX+' ders hazırlama hakkı doldu. Dersi okuyabilirsin; yarın Lexora’yı açınca hazırlanır.',6000)};
window.lxKonukDers={on,may,count,dirs,rec,open,jobs,sweep,full,tell,MAX,left:()=>Math.max(0,MAX-Q().ids.length),sent:id=>Q().ids.includes(id)};
})();
