// ${…} içindeki lang() şablon kurulurken modülde çalışır, işleyicide değil: ayıklanır.
// v547: Satır içi olay işleyicilerinde lang() öğenin "lang" özelliğine çarpar (TypeError: lang is not a function). window.lang() kullanılmalı.
const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'..');let bad=[];
for(const f of fs.readdirSync(dir).filter(f=>/\.(js|html)$/.test(f))){const s=fs.readFileSync(path.join(dir,f),'utf8');
 for(const m of s.matchAll(/on(click|change|input|submit)="[^"]*"/g))if(/(^|[^.\w])lang\(\)/.test(m[0].replace(/\$\{[^{}]*\}/g,'')))bad.push(f+': '+m[0].slice(0,80))}
if(bad.length){console.error(bad.join('\n'));process.exit(1)}console.log('OK inline-lang');
