// common-es.txt ve common-el.txt üretici (v1111). Kural common-en / common-ru ile aynı: sıklık listesi ∩ sözlük, kişi ve yer adları çıkarılmış.
// Sözlükler: npm dictionary-es (GPL-3.0 / LGPL-3.0 / MPL-1.1), dictionary-el (GPL-2.0 / LGPL-2.1 / MPL-1.1); MPL-1.1 koşuluyla kullanıldı. Çalıştırma: npm i dictionary-es dictionary-el nspell && node uret.mjs
import fs from 'fs';import nspell from 'nspell';
const R=new URL('../../',import.meta.url).pathname;
const f=l=>fs.readFileSync(R+'freq-'+l+'.txt','utf8').split(/\r?\n/).filter(Boolean);
// el: sözlük bütün biçimleri tek tek yazar
const el=new Set(fs.readFileSync('node_modules/dictionary-el/index.dic','utf8').split(/\r?\n/).map(x=>x.split('/')[0]).filter(x=>x===x.toLowerCase()));
const E=f('el').filter(w=>w.length>1&&el.has(w));
const es=nspell({aff:fs.readFileSync('node_modules/dictionary-es/index.aff'),dic:fs.readFileSync('node_modules/dictionary-es/index.dic')});
const CAP=new Set(fs.readFileSync('node_modules/dictionary-es/index.dic','utf8').split(/\r?\n/).map(x=>x.split(/[/\t ]/)[0]).filter(x=>/^[A-ZÁÉÍÓÚÑ][a-záéíóúüñ]+$/.test(x)).map(x=>x.toLowerCase()));const S=f('es').filter(w=>w.length>1&&/^[a-záéíóúüñ]+$/.test(w)&&!CAP.has(w)&&es.correct(w));
console.log(f('es').length,S.length,f('el').length,E.length);
for(const w of['madrid','juan','maría','rosa','españa','casa','introducción','pedro','méxico','carretera','dolores','lunes','dios'])process.stdout.write(w+':'+S.includes(w)+' ');
for(const w of['αθήνα','μαρία','γιώργος','βιβλίο','ελλάδα','σπίτι','νίκος','δευτέρα','θεός','είναι'])process.stdout.write(w+':'+E.includes(w)+' ');
fs.writeFileSync(R+'common-es.txt',S.join('\n')+'\n');fs.writeFileSync(R+'common-el.txt',E.join('\n')+'\n');
