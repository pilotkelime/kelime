const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

(async () => {
 const values = new Map([['lexora-gclient','client.apps.googleusercontent.com'],['lexora-picker-key','AIzaTestKey'],['lexora-picker-app','123456']]);
 const elements = {apkgDriveStatus:{textContent:''},apkgDriveSetup:{open:false}};
 let callback, downloaded=0, imported=0, scope;
 const google={accounts:{oauth2:{initTokenClient(options){scope=options.scope;return{requestAccessToken(){options.callback({access_token:'test-token'})}}}}},picker:{
  Document:{ID:'id',NAME:'name'},Response:{ACTION:'action',DOCUMENTS:'docs'},Action:{PICKED:'picked',CANCEL:'cancel'},ViewId:{DOCS:'docs'},
  DocsView:class{setIncludeFolders(){}},PickerBuilder:class{addView(){return this}setOAuthToken(){return this}setDeveloperKey(){return this}setAppId(){return this}setOrigin(){return this}setTitle(){return this}setCallback(fn){callback=fn;return this}build(){return{setVisible(){}}}}
 }};
 const context={window:{google},google,document:{getElementById:id=>elements[id]},localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)},location:{origin:'https://pilotkelime.github.io'},fetch:async()=>{downloaded++;return{ok:true,blob:async()=>new Blob(['deck'])}},Blob,File:class{constructor(parts,name){this.name=name;this.parts=parts}},tab:'add',apkg1:async f=>{assert.equal(f.name,'My Deck.apkg');imported++},esc:x=>x};
 context.window.window=context.window;
 vm.createContext(context);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../drive-picker.js'),'utf8'),context);
 await context.window.pickApkgFromDrive();
 assert.equal(scope,'https://www.googleapis.com/auth/drive.file');
 callback({action:'picked',docs:[{id:'bad',name:'notes.txt'}]});
 assert.equal(downloaded,0);
 assert.match(elements.apkgDriveStatus.textContent,/\.apkg/);
 callback({action:'picked',docs:[{id:'deck',name:'My Deck.apkg'}]});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(downloaded,1);assert.equal(imported,1);
 console.log('PASS: Drive picker rejects non-Anki files and imports selected .apkg');
})().catch(e=>{console.error(e);process.exitCode=1});
