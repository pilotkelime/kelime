// Import a user-selected Anki deck from Drive. This token is independent of appDataFolder sync.
(function(){
const KEY='lexora-picker-key',APP='lexora-picker-app',SCOPE='https://www.googleapis.com/auth/drive.file';
let loading=null;
function status(message){const el=document.getElementById('apkgDriveStatus');if(el)el.textContent=message}
function script(src,ready){if(ready())return Promise.resolve();return new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=()=>reject(new Error('Google dosya seçici yüklenemedi. İnternet bağlantını kontrol et.'));document.head.append(el)})}
async function pickerLibrary(){if(window.google&&google.picker)return;if(!loading)loading=script('https://apis.google.com/js/api.js',()=>!!window.gapi).then(()=>new Promise((resolve,reject)=>gapi.load('picker',{callback:resolve,onerror:()=>reject(new Error('Google Picker açılamadı.'))}))).catch(e=>{loading=null;throw e});await loading}
function accessToken(cid){return new Promise((resolve,reject)=>{const client=google.accounts.oauth2.initTokenClient({client_id:cid,scope:SCOPE,callback:response=>response.error?reject(new Error(response.error_description||response.error)):resolve(response.access_token),error_callback:e=>reject(new Error('Google oturum açma penceresi kapatıldı veya engellendi.'))});client.requestAccessToken({prompt:''})})}
async function importSelected(doc,token,photoLang){
 const id=doc[google.picker.Document.ID],name=doc[google.picker.Document.NAME]||'';
 if(!id||!name.toLowerCase().endsWith('.apkg')){status('Lütfen .apkg uzantılı bir Anki destesi seç.');return}
 status('Drive dosyası indiriliyor: '+name);
 try{
  const res=await fetch('https://www.googleapis.com/drive/v3/files/'+encodeURIComponent(id)+'?alt=media',{headers:{Authorization:'Bearer '+token}});
  if(!res.ok)throw new Error('Drive dosyası alınamadı ('+res.status+').');
  const file=new File([await res.blob()],name,{type:'application/octet-stream'});
  if(tab!=='add'){tab='add';draw()}
  if(photoLang){status('');await lxPhotoImport(file,photoLang)}else await apkg1(file);
 }catch(e){status(e.message||String(e));if(tab==='add')busyDone('❌ Drive yüklemesi başarısız',esc(e.message||String(e)),true)}
}
window.saveApkgDriveSetup=function(){
 const key=document.getElementById('apkgPickerKey').value.trim(),app=document.getElementById('apkgPickerApp').value.trim();
 if(!/^AIza[\w-]+$/.test(key)||!/^\d+$/.test(app)){status('API anahtarını ve sayısal Google Cloud proje numarasını kontrol et.');return}
 localStorage.setItem(KEY,key);localStorage.setItem(APP,app);
 document.getElementById('apkgDriveSetup').open=false;status('Drive seçici hazır. “Drive’dan seç” düğmesine bas.');
};
window.pickApkgFromDrive=async function(photoLang){
 const cid=localStorage.getItem('lexora-gclient'),key=localStorage.getItem(KEY),app=localStorage.getItem(APP);
 if(!cid||!key||!app){document.getElementById('apkgDriveSetup').open=true;status('Drive seçiciyi bir kez ayarla: Client ID, API anahtarı ve proje numarası gerekli.');return}
 try{
  status('Google Drive açılıyor…');
  await script('https://accounts.google.com/gsi/client',()=>!!(window.google&&google.accounts&&google.accounts.oauth2));
  const token=await accessToken(cid);
  await pickerLibrary();
  const view=new google.picker.DocsView(google.picker.ViewId.DOCS);view.setIncludeFolders(true);
  const picker=new google.picker.PickerBuilder().addView(view).setOAuthToken(token).setDeveloperKey(key).setAppId(app).setOrigin(location.origin).setTitle('Anki destesi (.apkg) seç').setCallback(data=>{
   if(data[google.picker.Response.ACTION]===google.picker.Action.PICKED){const doc=(data[google.picker.Response.DOCUMENTS]||[])[0];if(doc)importSelected(doc,token,photoLang)}
   else if(data[google.picker.Response.ACTION]===google.picker.Action.CANCEL)status('Drive seçimi iptal edildi.');
  }).build();picker.setVisible(true);status('Drive’dan .apkg dosyanı seç.');
 }catch(e){status(e.message||String(e))}
};
})();
