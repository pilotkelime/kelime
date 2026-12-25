const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),library=fs.readFileSync('library.js','utf8');
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
for(const [,script] of inline)new Function(script);
assert.match(html,/key === 'home' \? 'goHome\(\)' : key === 'lib' \? 'goCourses\(\)'/);
assert.match(html,/onclick="goHome\(\);return false" aria-label="Lexora ana sayfa"/);
assert.match(library,/onclick="goHome\(\)" title="Ana sayfa" aria-label="Ana sayfa"/);
const stack=[],events={};let index=-1,stopped=0,saved=0;
const c={D:{curCourse:'course1',texts:[{id:'lesson1',vt:0}]},tab:'lib',cur:0,libView:'home',studyDeck:null,rv:null,q:null,flip:false,
 window:{addEventListener:(name,fn)=>events[name]=fn},document:{getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:{classList:{remove(){}}}},location:{pathname:'/',search:'',hash:'',href:'/'},
 addEventListener(){},setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem(){}},toast(){},yp:{getCurrentTime:()=>42},vlCarry:null,vlStop:keep=>{assert.equal(keep,true);stopped++},save:()=>saved++,scrollTo(){},draw(){c.lxTrackRoute()},
 history:{state:null,replaceState(s){if(index<0){stack.push(s);index=0}else stack[index]=s;this.state=s},pushState(s){stack.splice(++index);stack.push(s);this.state=s},back(){assert.ok(index>0);this.state=stack[--index];events.popstate({state:this.state})}}};
c.window._vlPlayed=null;vm.createContext(c);
vm.runInContext('let vlSeeking=0;'+library.match(/^function vlPosNow\(.*$/m)[0],c);// v868+: konum oynatıcıdan ya da dersin kaydından okunur (gerçek yardımcı)
vm.runInContext(html.slice(html.indexOf('let lxRouteKey='),html.indexOf('function openChatGPT()')),c);
c.draw();c.tab='course';c.draw();c.tab='vlesson';c.draw();
const lessonDepth=index;
c.goHome();assert.equal(c.tab,'lib');assert.equal(c.libView,'home');assert.equal(index,lessonDepth+1);assert.equal(stopped,1);assert.equal(saved,1);assert.equal(c.D.texts[0].vt,42);
assert.equal(c.vlCarry.lessonId,'lesson1');assert.equal(c.vlCarry.time,42);
c.history.back();assert.equal(c.tab,'vlesson');assert.equal(c.cur,0);assert.equal(index,lessonDepth);
c.goHome();assert.equal(c.tab,'lib');assert.equal(c.libView,'home');
console.log('PASS: home leaves lesson directly; phone back restores lesson and playback position');
