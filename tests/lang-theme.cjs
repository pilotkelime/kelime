// Dil takibi (Tekrar, Kart tarayıcısı, Anki istatistikleri seçili dili izler), tema/vurgu seçici, dosya bırakma alanı.
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
const lum=c=>{const v=c.map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const rgb=h=>{h=h.trim().replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const ratio=(a,b)=>{const x=lum(rgb(a)),y=lum(rgb(b));return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(base+'/index.html');await p.waitForTimeout(900);
 await p.evaluate(()=>{const mk=(l,w)=>{D.words[l+':'+w]={w,l,deck:l==='en'?'English Deck':'Deutsch Deck',s:1,lv:1,tr:'tr-'+w,en:'m '+w,ex:'',ivl:0,due:0,created:Date.now()}};
  ['lighthouse','keeper','stairs'].forEach(w=>mk('en',w));['Leuchtturm','Treppe','Wärter'].forEach(w=>mk('de',w));save()});
 const txt=async s=>{await p.evaluate(s);await p.waitForTimeout(450);return p.evaluate(()=>document.querySelector('#v').innerText)};
 // 1) Dil takibi
 for(const[L,me,other,row,orow]of[['en',/lighthouse|keeper|stairs/i,/Leuchtturm|Treppe|Wärter/,'English Deck','Deutsch Deck'],['de',/Leuchtturm|Treppe|Wärter/,/lighthouse|keeper|stairs/i,'Deutsch Deck','English Deck']]){
  await p.evaluate(l=>setAppLang(l),L);await p.waitForTimeout(300);
  let t=await txt("(window._adIn=true,go('rev'))");assert.ok(t.includes(row),L+' Tekrar: kendi dil satırı yok');assert.ok(!t.includes(orow),L+' Tekrar: diğer dil satırı görünmemeli');
  t=await txt("go('browse')");assert.ok(me.test(t),L+' tarayıcı: kendi kelimeleri');assert.ok(!other.test(t),L+' tarayıcı: diğer dilin kelimeleri görünmemeli');
  t=await txt("go('astats')");assert.ok(!other.test(t));
  t=await txt("go('dict')");assert.ok(me.test(t)&&!other.test(t),L+' sözlük');
 }
 // 2) Tema seçici: her tema/vurgu birleşimi okunaklı mı (düğme metni ve gövde metni)
 await p.evaluate(()=>{localStorage.clear();applyTheme();setAppLang('en')});await p.click('#themeToggle');await p.waitForSelector('#lxThemeSheet .lx-topt');
 assert.equal(await p.locator('.lx-topt').count(),9);assert.equal(await p.locator('.lx-aopt').count(),5);
 const cfg=async()=>p.evaluate(()=>{const cs=getComputedStyle(document.documentElement),g=n=>cs.getPropertyValue(n).trim();return{ac:g('--ac'),on:g('--on-ac')||'#ffffff',bg:g('--bg'),fg:g('--fg'),card:g('--card'),muted:g('--muted'),theme:document.documentElement.dataset.theme||'',skin:document.documentElement.dataset.skin||'',accent:document.documentElement.dataset.accent||''}});
 const exp={system:['',''],light:['light',''],dark:['dark',''],oled:['dark','oled'],paper:['light','paper'],forest:['dark','forest']};
 for(const k of Object.keys(exp)){for(const a of ['','blue','gold','violet','rose']){
   await p.click(`[data-theme-pick=${k}]`);await p.click(`[data-accent-pick="${a}"]`);const c=await cfg();
   if(k!=='system'){assert.equal(c.theme,exp[k][0],k);assert.equal(c.skin,exp[k][1],k)}assert.equal(c.accent,a);
   const bad=[];if(ratio(c.on,c.ac)<4.5)bad.push('düğme '+ratio(c.on,c.ac).toFixed(2));if(ratio(c.fg,c.bg)<7)bad.push('metin '+ratio(c.fg,c.bg).toFixed(2));if(ratio(c.muted,c.card)<4.5)bad.push('soluk metin '+ratio(c.muted,c.card).toFixed(2));
   assert.equal(bad.length,0,`${k}/${a||'tema'}: düşük karşıtlık ${bad.join(', ')} ${JSON.stringify(c)}`)}}
 // 3) Seçim kalıcı
 await p.click('[data-theme-pick=oled]');await p.click('[data-accent-pick=violet]');await p.reload();await p.waitForTimeout(700);
 let c=await cfg();assert.deepEqual([c.theme,c.skin,c.accent],['dark','oled','violet']);assert.equal(await p.locator('#lxThemeSheet').count(),0);
 await p.evaluate(()=>{localStorage.clear();applyTheme()});
 // 4) Dosya bırakma alanı: sürüklenen TXT, içe aktarma önizlemesini açar
 await p.evaluate(()=>go('add'));await p.waitForTimeout(500);await p.evaluate(()=>lxSetAddTab('file'));
 assert.equal(await p.locator('#lxDrop').isVisible(),true);
 await p.evaluate(()=>{const dt=new DataTransfer();dt.items.add(new File(['The keeper climbed the stairs of the lighthouse every single evening. '.repeat(8)],'story.txt',{type:'text/plain'}));document.querySelector('#lxDrop').dispatchEvent(new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true}))});
 await p.waitForFunction(()=>/İçe aktar/.test(document.querySelector('#im').textContent),null,{timeout:8000});
 assert.match(await p.textContent('#im'),/1 ders/);
 assert.equal(errs.length,0,errs.join('\n'));
 await b.close();srv.close();console.log('lang-theme OK');
})().catch(e=>{console.error(e);process.exit(1)});
