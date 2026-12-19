// v578 AnkiDroid deste ekranı yazısı küçüldü: varsayılan 20px, kayıtlı boyut bir kez 4px küçülür (ns20)
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','ankidroid.js'),'utf8');
const def=src.match(/const AD_DEF=.*?;/)[0],fn=src.match(/function adUi\(\)\{.*?\n/)[0];
const run=st=>{const D={adUi:st};const f=new Function('D',def+fn+'return [adUi(),adUi(),D]');return f(D)};
let [a,b]=run(undefined);assert.equal(a.nameSize,20);assert.equal(b.nameSize,20);
[a,b]=run({nameSize:24,color:'#6a1b9a'});assert.equal(a.nameSize,20);assert.equal(b.nameSize,20,'iki kez küçülmez');assert.equal(a.color,'#6a1b9a');
[a]=run({nameSize:18});assert.equal(a.nameSize,16,'alt sınır 16');
[a]=run({nameSize:22,ns20:1});assert.equal(a.nameSize,22,'yeni ayar korunur');
const css=fs.readFileSync(path.join(__dirname,'..','lexora-theme.css'),'utf8');
assert.ok(/\.ad-cnt\{[^}]*font-size:calc\(var\(--ad-name,20px\) - 1px\)/.test(css),'sayaçlar deste adıyla birlikte küçülür');
console.log('OK ad-name-size');
