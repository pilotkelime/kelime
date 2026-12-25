// v965 (kılavuz G1–G4): GRAMER MODU. Kelimeyi değil YAPIYI sorar; Boşluk modunun ekranını kullanır (smShell). Sorular önceden yazılmış ve denetlenmiştir, telefonda üretilmez.
// Satır: cümle, cevap [köşeli] | yanlış seçenekler (virgülle) | tek cümlelik Türkçe kural | cümlenin Türkçesi.  "—" = artikel yok.
// Yeni konu = GR[dil].push([kimlik, ad, satırlar]). Yeni dil = GR'ye yeni anahtar. Denetim: tests/gramer-v965.cjs (her satır tek cevaplı, seçenekler ayrı, açıklama dolu).
// İlerleme kişiseldir: D.gram[dil]={t:{konu:{lv:1–4,c:seri}},q:{soru:üst üste doğru sayısı},off:{konu:1}}. Lexi modunun günlük kartlarına karışmaz.
const GR={de:[['art','der · die · das',`[Der] Tisch ist neu.|Die,Das|Tisch erildir: der Tisch.|Masa yeni.
[Die] Lampe ist kaputt.|Der,Das|-e ile biten isimlerin çoğu dişildir: die Lampe.|Lamba bozuk.
[Das] Mädchen spielt im Garten.|Der,Die|-chen ile biten isimler her zaman das alır.|Kız bahçede oynuyor.
[Die] Zeitung liegt auf dem Tisch.|Der,Das|-ung ile biten isimler her zaman dişildir.|Gazete masanın üstünde duruyor.
[Der] Montag ist mein freier Tag.|Die,Das|Günler, aylar ve mevsimler erildir.|Pazartesi benim boş günüm.
[Das] Auto steht vor dem Haus.|Der,Die|Auto nötrdür: das Auto.|Araba evin önünde duruyor.
[Die] Freiheit ist wichtig.|Der,Das|-heit ile biten isimler dişildir.|Özgürlük önemlidir.
[Der] Lehrer kommt aus Berlin.|Die,Das|-er ile biten erkek meslek adları erildir.|Öğretmen Berlinli.
[Die] Lehrerin ist sehr nett.|Der,Das|-in ile biten kadın meslek adları dişildir.|Öğretmen çok nazik.
[Das] Brötchen schmeckt gut.|Der,Die|-chen ile biten isimler her zaman das alır.|Küçük ekmek lezzetli.
[Die] Wohnung ist zu klein.|Der,Das|-ung ile biten isimler her zaman dişildir.|Daire fazla küçük.
[Der] Sommer war sehr heiß.|Die,Das|Mevsimler erildir: der Sommer.|Yaz çok sıcaktı.
[Das] Kind schläft schon.|Der,Die|Kind nötrdür: das Kind.|Çocuk çoktan uyuyor.
[Die] Möglichkeit ist gering.|Der,Das|-keit ile biten isimler dişildir.|İhtimal düşük.
[Der] Kaffee ist noch heiß.|Die,Das|Kaffee erildir: der Kaffee.|Kahve hâlâ sıcak.
[Das] Wasser ist kalt.|Der,Die|Wasser nötrdür: das Wasser.|Su soğuk.
[Die] Information ist falsch.|Der,Das|-ion ile biten isimler dişildir.|Bilgi yanlış.
[Die] Universität ist sehr alt.|Der,Das|-tät ile biten isimler dişildir.|Üniversite çok eski.
[Der] Zug kommt pünktlich an.|Die,Das|Zug erildir: der Zug.|Tren vaktinde geliyor.
[Das] Buch gehört mir.|Der,Die|Buch nötrdür: das Buch.|Kitap bana ait.
[Die] Freundschaft dauert schon lange.|Der,Das|-schaft ile biten isimler dişildir.|Dostluk uzun zamandır sürüyor.
[Das] Zentrum ist nicht weit.|Der,Die|-um ile biten isimlerin çoğu nötrdür.|Merkez uzak değil.
[Der] Frühling beginnt im März.|Die,Das|Mevsimler erildir; -ling eki de eril yapar.|İlkbahar martta başlar.
[Die] Musik ist zu laut.|Der,Das|-ik ile biten isimler dişildir.|Müzik fazla yüksek.
[Das] Essen ist fertig.|Der,Die|Fiilden yapılan isimler nötrdür: essen → das Essen.|Yemek hazır.
[Der] Januar ist kalt.|Die,Das|Aylar erildir: der Januar.|Ocak soğuktur.
[Die] Bäckerei öffnet um sechs.|Der,Das|-ei ile biten isimler dişildir.|Fırın altıda açılır.
[Das] Dokument ist wichtig.|Der,Die|-ment ile biten isimler nötrdür.|Belge önemli.
[Der] Honig ist süß.|Die,Das|-ig ile biten isimler erildir: der Honig, der König.|Bal tatlıdır.
[Die] Sonne scheint heute.|Der,Das|Sonne dişildir: die Sonne (ama der Mond).|Bugün güneş parlıyor.`],
['kasus','Dativ / Akkusativ',`Ich fahre mit [dem] Zug.|der,den|mit'ten sonra her zaman Dativ gelir: der Zug → dem Zug.|Trenle gidiyorum.
Das Geschenk ist für [den] Lehrer.|dem,der|für'den sonra her zaman Akkusativ gelir: der Lehrer → den Lehrer.|Hediye öğretmen için.
Wir gehen durch [den] Park.|dem,der|durch'tan sonra her zaman Akkusativ gelir.|Parkın içinden geçiyoruz.
Sie kommt aus [der] Schule.|die,den|aus'tan sonra her zaman Dativ gelir: die Schule → der Schule.|Okuldan geliyor.
Nach [dem] Essen trinke ich Kaffee.|das,den|nach'tan sonra her zaman Dativ gelir: das Essen → dem Essen.|Yemekten sonra kahve içerim.
Ich wohne bei [meiner] Tante.|meine,meinen|bei'dan sonra her zaman Dativ gelir: meine Tante → meiner Tante.|Teyzemin yanında oturuyorum.
Er geht ohne [seinen] Bruder.|seinem,sein|ohne'den sonra her zaman Akkusativ gelir: sein Bruder → seinen Bruder.|Kardeşi olmadan gidiyor.
Das Buch liegt auf [dem] Tisch.|den,der|Nerede? (durma) → Dativ: auf dem Tisch.|Kitap masanın üstünde duruyor.
Ich lege das Buch auf [den] Tisch.|dem,der|Nereye? (hareket) → Akkusativ: auf den Tisch.|Kitabı masanın üstüne koyuyorum.
Die Kinder spielen in [dem] Garten.|den,der|Nerede? → Dativ: in dem Garten (kısası: im Garten).|Çocuklar bahçede oynuyor.
Wir gehen in [den] Garten.|dem,der|Nereye? → Akkusativ: in den Garten.|Bahçeye gidiyoruz.
Das Bild hängt an [der] Wand.|die,den|Nerede? → Dativ: die Wand → der Wand.|Resim duvarda asılı.
Ich hänge das Bild an [die] Wand.|der,dem|Nereye? → Akkusativ: an die Wand.|Resmi duvara asıyorum.
Seit [einem] Jahr lerne ich Deutsch.|ein,einen|seit'tan sonra her zaman Dativ gelir: ein Jahr → einem Jahr.|Bir yıldır Almanca öğreniyorum.
Ich gehe zu [dem] Arzt.|den,der|zu'dan sonra her zaman Dativ gelir: zu dem Arzt (kısası: zum Arzt).|Doktora gidiyorum.
Er kommt von [der] Arbeit.|die,den|von'dan sonra her zaman Dativ gelir.|İşten geliyor.
Wir laufen um [den] See.|dem,der|um'dan sonra her zaman Akkusativ gelir: der See → den See.|Gölün çevresinde koşuyoruz.
Sie ist gegen [den] Plan.|dem,der|gegen'den sonra her zaman Akkusativ gelir.|O, plana karşı.
Die Katze sitzt unter [dem] Stuhl.|den,der|Nerede? → Dativ: unter dem Stuhl.|Kedi sandalyenin altında oturuyor.
Die Katze läuft unter [den] Stuhl.|dem,der|Nereye? → Akkusativ: unter den Stuhl.|Kedi sandalyenin altına koşuyor.
Ich helfe [dem] Mann.|den,der|helfen fiili Dativ ister: der Mann → dem Mann.|Adama yardım ediyorum.
Ich sehe [den] Mann.|dem,der|sehen fiili Akkusativ ister: der Mann → den Mann.|Adamı görüyorum.
Ich danke [der] Frau.|die,den|danken fiili Dativ ister: die Frau → der Frau.|Kadına teşekkür ediyorum.
Er gibt [dem] Kind einen Apfel.|das,den|Kime? → Dativ: das Kind → dem Kind.|Çocuğa bir elma veriyor.
Ich kaufe [einen] Apfel.|ein,einem|kaufen fiili Akkusativ ister: ein Apfel → einen Apfel.|Bir elma alıyorum.
Das Auto gehört [meinem] Vater.|meinen,mein|gehören fiili Dativ ister: mein Vater → meinem Vater.|Araba babama ait.
Ich warte auf [den] Bus.|dem,der|warten auf kalıbı Akkusativ ister.|Otobüsü bekliyorum.
Wir sprechen mit [der] Lehrerin.|die,den|mit'ten sonra her zaman Dativ gelir: die Lehrerin → der Lehrerin.|Öğretmenle konuşuyoruz.
Der Zug fährt durch [die] Stadt.|der,dem|durch'tan sonra Akkusativ gelir; dişilde die değişmez.|Tren şehrin içinden geçiyor.
Ich stelle die Flasche neben [das] Glas.|dem,den|Nereye? → Akkusativ; nötrde das değişmez.|Şişeyi bardağın yanına koyuyorum.`]],
en:[['art','a · an · the',`She is [a] teacher.|an,the,—|Meslek söylerken a/an kullanılır.|O bir öğretmen.
He ate [an] apple.|a,—|Sesli harfle başlayan kelimeden önce an gelir.|Bir elma yedi.
I think [the] sun is very strong today.|a,an,—|Tek olan şeyler the alır: the sun, the moon.|Bence bugün güneş çok kuvvetli.
I love [—] music.|a,an|Genel anlamda konuşurken artikel kullanılmaz.|Müziği severim.
Can you close [the] door, please?|an,—|İkimizin de bildiği belirli şey the alır.|Kapıyı kapatır mısın lütfen?
I go to [—] work by car.|the,a,an|go to work kalıbında artikel yoktur.|İşe arabayla giderim.
She plays [the] piano.|a,an,—|Çalgı adlarından önce the gelir.|O piyano çalar.
We had [—] dinner at eight.|the,a,an|Öğün adlarından önce artikel kullanılmaz.|Akşam yemeğini sekizde yedik.
He is [an] honest man.|a,—|honest'ta h okunmaz, kelime sesli sesle başlar: an honest.|O dürüst bir adam.
I saw a dog. [The] dog was black.|A,An|İkinci kez söz edilen şey the alır.|Bir köpek gördüm. Köpek siyahtı.
She goes to [—] school every day.|a,an|Öğrenci olarak okula gitmek: go to school, artikelsiz.|Her gün okula gider.
It takes [an] hour.|a,the,—|hour'da h okunmaz: an hour.|Bir saat sürer.
It was [a] useful book.|an,—|useful "yu" sesiyle başlar, sessiz sayılır: a useful.|Faydalı bir kitaptı.
I think [—] dogs are loyal animals.|a,an|Bir türün geneli için çoğulda artikel kullanılmaz.|Bence köpekler sadık hayvanlardır.
What [a] beautiful day!|an,the,—|What + a/an + sıfat + tekil isim.|Ne güzel bir gün!
He is [the] best pilot in the unit.|a,an,—|En üstünlük derecesinden önce the gelir.|O birlikteki en iyi pilot.
I have [—] breakfast at seven.|the,a,an|Öğün adlarından önce artikel kullanılmaz.|Kahvaltıyı yedide yaparım.
She lives in [—] Germany.|the,a,an|Ülke adlarının çoğu artikelsizdir.|O Almanya'da yaşıyor.
He lives in [the] United States.|a,an,—|States, Kingdom, Republic içeren ülke adları the alır.|O Amerika Birleşik Devletleri'nde yaşıyor.
We go there once [a] week.|the,an,—|Sıklık bildirirken a/an: once a week.|Oraya haftada bir gideriz.
Can I have [a] glass of water?|an,—|Tekil sayılabilir isim tek başına kalamaz; sessizle başlıyorsa a alır.|Bir bardak su alabilir miyim?
We swam in [the] Black Sea.|a,an,—|Deniz, okyanus ve nehir adları the alır.|Karadeniz'de yüzdük.
I need [—] information about the course.|an,a|information sayılamaz; a/an almaz.|Kurs hakkında bilgiye ihtiyacım var.
He gave me [—] good advice.|a,an|advice sayılamaz; a/an almaz.|Bana iyi bir tavsiye verdi.
I play [—] football on Sundays.|the,a,an|Spor adlarından önce artikel kullanılmaz.|Pazarları futbol oynarım.
This is [the] first time I have flown.|a,an,—|Sıra sayılarından önce the gelir.|Bu ilk uçuşum.
He came by [—] bus.|the,a,an|by + taşıt kalıbında artikel yoktur.|Otobüsle geldi.
I have [an] idea.|a,—|Sesli harfle başlayan kelimeden önce an gelir.|Bir fikrim var.
You should take [—] advantage of the traffic jam.|the,a,an|take advantage of artikelsiz bir kalıptır.|Trafik sıkışıklığından faydalanmalısın.
He is [a] European citizen.|an,—|European "yu" sesiyle başlar: a European.|O bir Avrupa vatandaşı.`],
['would','will · would',`If it rains tomorrow, we [will] stay home.|would,would have|Gerçek olasılık (if + geniş zaman) → will.|Yarın yağmur yağarsa evde kalırız.
If I had more time, I [would] learn Russian.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Daha çok vaktim olsaydı Rusça öğrenirdim.
I think it [will] rain tonight.|would,would have|Gelecek tahmini → will.|Sanırım bu gece yağmur yağacak.
It [would] only take five minutes if the road were empty.|will,would have|Hayalî durum → would.|Yol boş olsaydı yalnızca beş dakika sürerdi.
She said she [would] call me.|will,would have|Aktarılan sözde will, would olur.|Beni arayacağını söyledi.
I promise I [will] be on time.|would,would have|Söz verirken will kullanılır.|Söz veriyorum, vaktinde orada olacağım.
If I were you, I [would] take the job.|will,would have|If I were you → would.|Yerinde olsam işi kabul ederdim.
[Would] you like some tea?|Will,Do|Kibar teklif: Would you like…?|Biraz çay ister misiniz?
When I was a child, we [would] play outside all day.|will,would have|Geçmişte tekrarlanan alışkanlık → would.|Çocukken bütün gün dışarıda oynardık.
Don't worry, I [will] help you.|would,would have|O anda verilen karar ve teklif → will.|Merak etme, sana yardım edeceğim.
If she studied harder, she [would] pass the exam.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Daha çok çalışsa sınavı geçerdi.
If you call him now, he [will] answer.|would,would have|Gerçek olasılık (if + geniş zaman) → will.|Onu şimdi ararsan açar.
I [would] love to visit Japan one day.|will,would have|İstek bildirirken would love / would like.|Bir gün Japonya'yı görmeyi çok isterim.
He knew it [would] be difficult.|will,would have|Geçmişten bakılan gelecek → would.|Zor olacağını biliyordu.
If we had left earlier, we [would have] caught the train.|would,will|Geçmişte gerçekleşmemiş durum (if + had + 3. hâl) → would have + 3. hâl.|Daha erken çıksaydık trene yetişirdik.
The meeting [will] start at nine tomorrow.|would,would have|Kesin gelecek → will.|Toplantı yarın dokuzda başlayacak.
I [would] rather stay home tonight.|will,would have|would rather: tercih bildiren kalıp.|Bu gece evde kalmayı tercih ederim.
If I won the lottery, I [would] buy a house.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Piyangoyu kazansam bir ev alırdım.
I'm sure you [will] like the film.|would,would have|Gelecek tahmini → will.|Filmi beğeneceğinden eminim.
What [would] you do if you lost your phone?|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Telefonunu kaybetsen ne yapardın?
If the weather is good, we [will] fly tomorrow.|would,would have|Gerçek olasılık (if + geniş zaman) → will.|Hava iyi olursa yarın uçacağız.
If the weather were better, we [would] fly today.|will,would have|Hayalî durum (if + were) → would.|Hava daha iyi olsaydı bugün uçardık.
He promised he [would] come.|will,would have|Aktarılan sözde will, would olur.|Geleceğine söz verdi.
[Would] you mind opening the window?|Will,Do|Would you mind + -ing: kibar rica.|Pencereyi açar mısınız?
If I had known, I [would have] told you.|would,will|Geçmişte gerçekleşmemiş durum (if + had + 3. hâl) → would have + 3. hâl.|Bilseydim sana söylerdim.
I hope she [will] call soon.|would,would have|hope'tan sonra gelecek için will.|Umarım yakında arar.
I wish he [would] stop talking.|will,would have|wish + would: birinin bir şeyi yapmasını istemek.|Keşke konuşmayı kesse.
As soon as he arrives, we [will] begin.|would,would have|as soon as + geniş zaman, ana cümlede will.|O gelir gelmez başlayacağız.
She thought the trip [would] take two hours.|will,would have|Geçmişten bakılan gelecek → would.|Yolculuğun iki saat süreceğini sanıyordu.
If I didn't have to work, I [would] travel more.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Çalışmak zorunda olmasam daha çok gezerdim.`]]};
const GR_N=10,GR_NONE='—',_grB={};
function grBank(l){if(_grB[l])return _grB[l];const out=[];for(const[tp,name,raw]of GR[l]||[])raw.split('\n').forEach((ln,i)=>{const[s,d,ex,tr]=ln.split('|'),m=/^(.*)\[([^\]]+)\](.*)$/.exec(s||'');if(!m||!d||!ex)return;out.push({id:tp+':'+i,tp,name,pre:m[1],ans:m[2],post:m[3],opts:d.split(',').map(x=>x.trim()).filter(Boolean),ex,tr:tr||''})});return _grB[l]=out}
function grTopics(l){return(GR[l]||[]).map(([id,name])=>({id,name}))}
function gramLang(){let l='';try{const s=lessonWordStudy;if(s&&s.lesson)l=s.lesson.l;else l=dkParse(studyDeck).lg}catch(_){}return GR[l]?l:lang()}
function grSt(l){const g=D.gram=D.gram||{},s=g[l]=g[l]||{};s.t=s.t||{};s.q=s.q||{};s.off=s.off||{};return s}
function grLv(l,tp){return(grSt(l).t[tp]||{}).lv||1}
// Tur: zayıf konudan daha çok soru; konu içinde önce son yanlış yapılan, sonra hiç sorulmayan, sonra az bilinen
function grPick(l){const S=grSt(l),B=grBank(l),T=grTopics(l).filter(t=>!S.off[t.id]),W=T.map(t=>5-grLv(l,t.id)),sum=W.reduce((a,b)=>a+b,0)||1,out=[];
 const rank=x=>{const v=S.q[x.id];return v===0?0:v===undefined?1:1+v};
 T.forEach((t,i)=>{const n=Math.max(1,Math.round(GR_N*W[i]/sum)),it=mix(B.filter(x=>x.tp===t.id)).sort((a,b)=>rank(a)-rank(b));out.push(...it.slice(0,n))});return mix(out).slice(0,GR_N)}
function gramPlay(p){const l=gramLang();if(!GR[l]){p.innerHTML=`<div class="box">Gramer soruları şimdilik İngilizce ve Almanca için hazır. ${esc(LNAME[l]||l)} sonra eklenecek.</div>`;return}
 if(!q||q.sm!=='gram'||q.gr!==l)q={sm:'gram',gr:l,list:grPick(l),i:0,ok:0,bad:0,res:{}};
 if(q.i>=q.list.length)return grEnd(p);const x=q.list[q.i];if(q.cur!==x){q.cur=x;q.done=false;q.opt=mix([x.ans,...x.opts])}
 const lab=o=>o===GR_NONE?'— (artikel yok)':esc(o);
 p.innerHTML=smShell(`<small>${q.i+1} / ${q.list.length}</small><b class="gr-tp"><span class="lvc l${grLv(l,x.tp)}">${grLv(l,x.tp)}</span>${esc(x.name)}</b>`,`<div class="sm-sent">${esc(x.pre)}<span class="sm-gap" id="gap" style="--n:${Math.max(3,Math.min(10,x.ans.length))}" aria-label="boşluk">&nbsp;</span>${esc(x.post)}</div><div class="gr-exp" id="grx" aria-live="polite"></div>`,q.opt.map((o,j)=>`<button type="button" class="sm-opt" onclick="gramAns(${j})">${lab(o)}</button>`).join('')+`<button type="button" class="gr-skip" onclick="gramAns(-1)">Bilmiyorum</button><div id="sf"></div>`);lFit()}
function gramAns(j){if(!q||q.sm!=='gram'||q.done)return;const x=q.cur,l=q.gr,S=grSt(l),ok=j>=0&&q.opt[j]===x.ans,keep=q;q.done=true;
 const ft=document.querySelector('#p .sm-foot');if(ft)ft.style.minHeight=ft.offsetHeight+'px';
 const g=$('#gap');if(g){g.textContent=x.ans;g.className='sm-gap '+(ok?'ok':'bad')}
 document.querySelectorAll('#p .sm-opt').forEach((b,i)=>{if(q.opt[i]===x.ans)b.classList.add('ok');else if(i===j)b.classList.add('bad');else b.hidden=true;b.disabled=true});const sk=document.querySelector('#p .gr-skip');if(sk)sk.hidden=true;
 const e=$('#grx');if(e)e.innerHTML=`<b>${esc(x.ex)}</b>${x.tr?`<small>${esc(x.tr)}</small>`:''}`;
 // seviye: 4 doğru üst üste → +1; 2 yanlış üst üste → −1
 const T=S.t[x.tp]=S.t[x.tp]||{lv:1,c:0};if(ok){T.c=Math.max(T.c,0)+1;if(T.c>=4){T.lv=Math.min(4,T.lv+1);T.c=0}S.q[x.id]=(S.q[x.id]||0)+1;q.ok++}else{T.c=Math.min(T.c,0)-1;if(T.c<=-2){T.lv=Math.max(1,T.lv-1);T.c=0}S.q[x.id]=0;q.bad++;
  // aynı kural başka bir cümleyle iki soru sonra yeniden gelir
  const more=mix(grBank(l).filter(y=>y.tp===x.tp&&!q.list.includes(y)))[0];if(more&&q.list.length<GR_N+4)q.list.splice(Math.min(q.list.length,q.i+3),0,more)}
 const R=q.res[x.tp]=q.res[x.tp]||[0,0];R[ok?0:1]++;save();
 $('#sf').innerHTML='<button type="button" class="known" onclick="smNext()">Devam</button>';if(ok)lPop('Doğru!');lFit();
 try{if(conf().autoSound!==false)speak((x.pre+(x.ans===GR_NONE?'':x.ans)+x.post).replace(/\s+/g,' '),l)}catch(_){}
 if(ok)smAuto(keep,x.pre+x.ans+x.post+x.ex+x.tr)}
function grEnd(p){const l=q.gr,n=q.ok+q.bad,pc=n?Math.round(100*q.ok/n):0;p.innerHTML=smShell('<small>Gramer</small>',`<div class="sm-big">%${pc}</div><div>${q.ok} doğru · ${q.bad} yanlış</div><div class="gr-res">${grTopics(l).filter(t=>q.res[t.id]).map(t=>`<div><span class="lvc l${grLv(l,t.id)}">${grLv(l,t.id)}</span><b>${esc(t.name)}</b><small>${q.res[t.id][0]} doğru · ${q.res[t.id][1]} yanlış</small></div>`).join('')}</div>`,'<button type="button" class="known" onclick="q=null;draw()">↺ Yeni tur</button>')}
// Çark menüsü: konular (aç/kapa) ve seviyeleri
function grSoHtml(){const l=gramLang(),S=grSt(l);if(!GR[l])return'';return`<div class="sorow so-qtypes gr-so" role="group" aria-label="Gramer konuları"><span class="so-qlabel">Konular · ${esc(LNAME[l]||l)}</span>${grTopics(l).map(t=>`<label><input type="checkbox" data-t="${t.id}" ${S.off[t.id]?'':'checked'} onchange="grTopicSet(this)"> ${esc(t.name)} <span class="lvc l${grLv(l,t.id)}">${grLv(l,t.id)}</span></label>`).join('')}</div><p class="gr-note">Dört doğru üst üste konunun seviyesini yükseltir. Zayıf konudan daha çok soru gelir.</p>`}
function grTopicSet(el){const l=gramLang(),S=grSt(l);if(el.checked)delete S.off[el.dataset.t];else S.off[el.dataset.t]=1;if(grTopics(l).every(t=>S.off[t.id])){delete S.off[el.dataset.t];el.checked=true;toast('En az bir konu açık olmalı.');return}soChanged('gram')}
function gramOpen(){try{lessonWordStudy=null}catch(_){}studyDeck='@L:'+lang();rv=null;document.body.classList.remove('reviewing');tab='study';mode='gram';q=null;draw()}
