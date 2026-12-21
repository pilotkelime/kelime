// Drive auto preference: isolated VM; no network, no real Google account or user data.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(require('node:path').join(__dirname,'../sync.js'),'utf8');
function fixture(local=new Map([['lexora-gclient','test.apps.googleusercontent.com'],['lexora-gsync','1'],['lexora-gtok',JSON.stringify({tok:'mock',exp:Date.now()+3600000})]])){
 const timers=[],events={},messages=[],calls=[],toggle={checked:false},sm={textContent:'',scrollIntoView(){}};
 const c={window:null,booted:true,DV:1,localStorage:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)},navigator:{wakeLock:{request:async()=>({release(){}})}},document:{visibilityState:'visible',addEventListener:(n,f)=>events[n]=f,getElementById:id=>id==='lx-sync-auto'?toggle:null,querySelector:()=>null,body:{classList:{contains:()=>false}}},addEventListener:(n,f)=>events[n]=f,$:id=>id==='#sm'?sm:null,setTimeout:(f,t)=>{timers.push([f,t]);return 0},setInterval:()=>{},clearTimeout(){},confirm:()=>false,toast(){},fakeTransfer:async(say,interactive)=>{calls.push(interactive);local.set('lexora-gsync','1');return{words:1,applied:0,up:0,down:0,sec:0}},fakeMessage:t=>messages.push(t)};
 c.window=c;vm.createContext(c);
 // Stub transport only, leaving the scheduler, run gate, preference and UI handlers real.
 vm.runInContext(source.replace('window.syncDebug={','window.testMark=markPending;window.testRetry=retryLater;runUnlocked=fakeTransfer;setMsg=fakeMessage;window.testRun=run;window.testFlags=(b,i,r)=>{busy=b;inter=i;resumeWanted=r;stopReq=false};window.testState=()=>({busy,inter,resumeWanted,stopReq});window.syncDebug={'),c);
 return {c,local,timers,events,calls,toggle,messages};
}
(async()=>{
 let f=fixture();
 await f.c.syncDebug.auto();assert.deepEqual(f.calls,[],'new version defaults to paused, including existing Drive account');
 await f.c.syncNow();assert.deepEqual(f.calls,[true]);assert.equal(f.local.get('lexora-gauto'),undefined);
 await f.c.syncDebug.auto();assert.deepEqual(f.calls,[true],'manual success must not enable automatic scheduler');
 f.c.syncSetAuto(true);assert.equal(f.local.get('lexora-gauto'),'1');assert.equal(f.toggle.checked,true);
 await f.c.syncDebug.auto();assert.deepEqual(f.calls,[true,false]);
 f.c.syncSetAuto(false);assert.equal(f.local.get('lexora-gauto'),'0');assert.equal(f.toggle.checked,false);
 await f.c.syncDebug.auto();assert.deepEqual(f.calls,[true,false]);
 const reopened=fixture(f.local);await reopened.c.syncDebug.auto();assert.deepEqual(reopened.calls,[],'off survives reload');
 await reopened.c.syncNow();assert.deepEqual(reopened.calls,[true]);assert.equal(reopened.local.get('lexora-gauto'),'0','manual does not reset pause');
 f=fixture();f.c.syncSetAuto(true);f.c.testFlags(true,false,true);f.c.syncSetAuto(false);
 assert.equal(f.c.testState().stopReq,true);assert.equal(f.c.testState().resumeWanted,false);
 f=fixture();f.c.syncSetAuto(true);f.c.testFlags(true,true,true);f.c.syncSetAuto(false);
 assert.equal(f.c.testState().stopReq,false,'manual transfer can continue with auto off');
 f.c.syncStop();assert.equal(f.c.testState().stopReq,true);assert.equal(f.local.get('lexora-gauto'),'0');
 f=fixture();f.c.syncSetAuto(true);f.c.testFlags(false,false,true);f.events.visibilitychange();
 const pending=f.timers.find(([,t])=>t===600);assert(pending);f.c.syncSetAuto(false);await pending[0]();assert.deepEqual(f.calls,[],'queued resume rechecks preference');
 f=fixture();f.c.syncSetAuto(true);f.c.testFlags(true,false,true);f.local.set('lexora-gauto','0');f.events.storage({key:'lexora-gauto'});assert.equal(f.c.testState().stopReq,true);assert.equal(f.toggle.checked,false);
 f=fixture();f.c.syncSetAuto(true);f.local.set('lexora-restore-paused','1');await f.c.syncDebug.auto();await f.c.testRun(()=>{},true);assert.deepEqual(f.calls,[],'restore pause overrides auto and still requires manual confirmation');
 f=fixture();f.c.syncSetAuto(true);f.local.delete('lexora-gsync');f.local.set('lexora-gsyncerr','Ağ hatası: Failed to fetch');
 f.events.online();await f.timers.find(([,ms])=>ms===600)[0]();assert.deepEqual(f.calls,[false],'reconnect uses a valid token with no interactive login');
 f.local.delete('lexora-gtok');await f.timers.find(([,ms])=>ms===600)[0]();assert.deepEqual(f.calls,[false],'no login popup on reconnect');
 f=fixture();f.c.syncSetAuto(true);f.local.delete('lexora-gsync');f.c.testMark();
 assert(f.c.syncPending());assert(!f.local.get('lexora-gpending').includes('mock'));
 f.local.set('lexora-gsyncerr','Kelime çakışması: old');
 const restart=fixture(f.local);await restart.c.syncDebug.auto();assert.deepEqual(restart.calls,[false]);
 f.c.testRetry();f.c.testRetry();assert.equal(f.timers.filter(([,ms])=>ms===5000).length,1);
 f.c.syncStop();assert.equal(f.local.has('lexora-gpending'),false);
 await f.timers.find(([,ms])=>ms===5000)[0]();assert.deepEqual(f.calls,[]);
 f=fixture();f.c.syncSetAuto(true);f.local.delete('lexora-gsync');f.c.testMark();
 f.local.set('lexora-gtok',JSON.stringify({tok:'expired',exp:1}));
 assert(!f.c.syncPending());await f.c.syncDebug.auto();assert.deepEqual(f.calls,[]);
 console.log('PASS: default pause, manual sync, opt-in, stop, reload, pending resume, cross-tab and restore guard.');
})().catch(e=>{console.error(e);process.exitCode=1});
