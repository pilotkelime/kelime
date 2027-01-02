/* Lexora Home Dashboard v138
 * Uses existing app state (D, lang, dkey, coins, cgoal, streak, counts, dayVal, go, cycleTheme, openEditor, card).
 * Safe drop-in: never mutates D.words, D.texts, D.courses, or D.log schemas.
 */
(function () {
  function lxEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function lxGreeting() {
  const h = new Date().getHours();
  const dayNum = Math.floor(Date.now() / 86400000);
  let msgs;
  if (h < 5) {
    msgs = [
      '🦉 Gece kuşu mesaisi — sessizlikte kelimeler daha iyi oturur',
      '🌙 Herkes uyurken kelime avı — gece kuşuna saygı!',
      '✨ Saat geç ama hafıza taze, birkaç kelime daha kapalım'
    ];
  } else if (h < 8) {
    msgs = [
      '🌅 Erken kalkan kelime alır — günaydın!',
      '☕ Güneşten önce uyanmışsın, zihin jilet gibi!',
      '🌄 Sabahın ilk ışıklarıyla birkaç kelime iyi gider'
    ];
  } else if (h < 12) {
    msgs = [
      '☀️ Günaydın! Kahve soğumadan birkaç kelime kapalım',
      '☀️ Günaydın — güne taze bir kelimeyle başla',
      '⚡ Sabah enerjisi yerindeyken seri büyüsün!'
    ];
  } else if (h < 15) {
    msgs = [
      '🍽️ Öğle molasına 3 dakikalık kelime arası',
      '🌤️ Gün ortası zihin molası — birkaç tekrar iyi gelir',
      '⚡ Öğle arası şarjı: kısa bir kelime turu!'
    ];
  } else if (h < 18) {
    msgs = [
      '☕ İkindi rehavetini birkaç kelimeyle dağıtalım',
      '🔋 Öğleden sonra pil tazeleme vakti — haydi devam!',
      '🌤️ Günün ikinci yarısında tempo düşmesin'
    ];
  } else if (h < 21) {
    msgs = [
      '🌆 İyi akşamlar! Günün yorgunluğunu birkaç kelimeyle at',
      '✨ Akşam serinliğinde kısa bir tekrar iyi gider',
      '🌇 Gün biterken hedefi tamamlamaya az kaldı'
    ];
  } else {
    msgs = [
      '🌙 Gece kuşu modu açıldı — uyumadan son bir tur!',
      '🦉 Yatmadan önce 5 dakika: uyurken beyin pekiştirsin',
      '🌌 Günün son kelimeleri en kalıcı olanlardır'
    ];
  }
  return msgs[(dayNum + h) % msgs.length];
}

  function lxCalendarDay() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }
  function lxIsDailyWordReviewed(l, day) {
    try { return localStorage.getItem('lexora-daily-reviewed-' + l) === day; } catch (_) { return false; }
  }
  window.lxMarkDailyWordReviewed = function (key) {
    const l = String(key || '').slice(0,2);
    if (l !== 'en' && l !== 'de') return;
    try { localStorage.setItem('lexora-daily-reviewed-' + l, lxCalendarDay()); } catch (_) {}
  };
  function lxScheduleMidnightRefresh() {
    clearTimeout(window.__lxWotdMidnightTimer);
    const n = new Date();
    const next = new Date(n.getFullYear(), n.getMonth(), n.getDate()+1, 0, 0, 1);
    window.__lxWotdMidnightTimer = setTimeout(() => {
      if ((typeof tab === 'undefined' || tab === 'lib') && typeof draw === 'function') draw();
    }, Math.max(1000, next.getTime()-n.getTime()));
  }

  function lxSpeak(word, l) {
    if (!word) return;
    if (typeof speak === 'function') {
      try { speak(word, l); return; } catch (_) {}
    }
    if ('speechSynthesis' in window) {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(word);
        u.lang = l === 'de' ? 'de-DE' : 'en-US';
        speechSynthesis.speak(u);
      } catch (_) {}
    }
  }
  window.lxSpeak = lxSpeak;

  function lxOpenWord(key, word, l) {
    if (key && typeof D !== 'undefined' && D.words && D.words[key]) {
      if (typeof openEditor === 'function') {
        openEditor(key, () => { if (typeof draw === 'function') draw(); });
        return;
      }
    }
    if (word && typeof card === 'function') {
      card(word, '', l || (typeof lang === 'function' ? lang() : 'en'));
      return;
    }
    if (typeof go === 'function') go('dict');
  }
  window.lxOpenWord = lxOpenWord;

  window.lxOpenDailyWord = function lxOpenDailyWord() {
    const w = window.__lxWotd;
    if (!w) { if (typeof go === 'function') go('dict'); return; }
    if (w.key && typeof revOne === 'function' && revOne(w.key)) return;
    const modal = document.createElement('div');
    modal.className = 'lx-anki-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Günün kelimesi kartı');
    modal.innerHTML = `<button class="lx-anki-scrim" type="button" aria-label="Kapat" onclick="this.closest('.lx-anki-modal').remove()"></button>
      <section class="lx-anki-card"><button class="lx-anki-close" type="button" aria-label="Kapat" onclick="this.closest('.lx-anki-modal').remove()">×</button>
      <div class="lx-wotd-kicker">Günün kelimesi · ${w.lang === 'de' ? 'Almanca' : 'İngilizce'}</div>
      <div class="lx-anki-front"><div class="lx-anki-thumb">${w.img ? `<span>${lxEsc(w.word.slice(0,1).toUpperCase())}</span><img data-img="${lxEsc(w.img)}" alt="">` : lxEsc(w.word.slice(0,1).toUpperCase())}</div><h2>${lxEsc(w.word)}</h2><button type="button" class="lx-anki-sound" onclick="lxSpeakDailyWord()" aria-label="Kelimeyi seslendir">${lxIcon('speaker','solo')}</button></div>
      <div class="lx-anki-answer" hidden><div class="lx-anki-divider"></div><div class="lx-anki-label">Anlamı</div><p>${lxEsc(w.mean || 'Anlam eklenmemiş')}</p>${w.example ? `<div class="lx-anki-label">Örnek</div><p class="lx-anki-example">${lxEsc(w.example)}</p>` : ''}</div>
      <button type="button" class="lx-anki-reveal" onclick="lxRevealDailyWord(this)">Cevabı göster</button>
      <button type="button" class="lx-anki-open" hidden onclick="lxOpenDailyWordExact()">Kartı aç</button></section>`;
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
    document.body.appendChild(modal);
    if (typeof fill === 'function') fill();
    modal.querySelector('.lx-anki-reveal').focus();
  };

  window.lxOpenDailyWordExact = function () {
    const w = window.__lxWotd;
    document.querySelector('.lx-anki-modal')?.remove();
    if (w) lxOpenWord(w.key, w.word, w.lang);
  };

  window.lxRevealDailyWord = function (button) {
    const card = button.closest('.lx-anki-card');
    card.querySelector('.lx-anki-answer').hidden = false;
    button.hidden = true;
    card.querySelector('.lx-anki-open').hidden = false;
    card.classList.add('revealed');
  };

  window.lxSetLanguage = function (l) {
    if (typeof D === 'undefined') return;
    if (typeof setAppLang === 'function') { setAppLang(l); return; }
    D.lang = l;
    if (typeof save === 'function') save();
    if (typeof draw === 'function') draw();
  };

  window.lxSpeakDailyWord = function lxSpeakDailyWord() {
    const w = window.__lxWotd;
    if (w) lxSpeak(w.word, w.lang);
  };

  function lxPickDailyWord(l, dk) {
    // v888: günün kelimesi gün boyu aynı kalır; her kelime değişikliğinde bütün sözlük yeniden taranmaz (kayıt silinir ya da yok sayılırsa yeniden seçilir)
    const id = l + '|' + dk, keep = _wotdKey.get(id), W = (typeof D !== 'undefined' && D.words) || {};
    if (keep && Object.hasOwn(W, keep) && W[keep] && W[keep].s !== 3) return memo('wotd|' + id, () => lxDailyOf(keep, W[keep], l + ':'));
    const r = memo('wotd|' + id, () => lxPickDailyWordRaw(l, dk));
    if (r && r.key) { _wotdKey.clear(); _wotdKey.set(id, r.key); }
    return r;
  }
  const D1 = s => s.split(',').map(x => x.split(':'));
  const LX_DAY1 = { en: D1('friend:arkadaş,weather:hava durumu,breakfast:kahvaltı,learn:öğrenmek,quiet:sessiz,journey:yolculuk,bridge:köprü,kitchen:mutfak,happy:mutlu,tomorrow:yarın,window:pencere,remember:hatırlamak,river:nehir,strong:güçlü'),
    de: D1('Freund:arkadaş,Wetter:hava durumu,Frühstück:kahvaltı,lernen:öğrenmek,ruhig:sakin,Reise:yolculuk,Brücke:köprü,Küche:mutfak,glücklich:mutlu,morgen:yarın,Fenster:pencere,Straße:sokak,Fluss:nehir,stark:güçlü'),
    es: D1('amigo:arkadaş,tiempo:hava; zaman,desayuno:kahvaltı,aprender:öğrenmek,tranquilo:sakin,viaje:yolculuk,puente:köprü,cocina:mutfak,feliz:mutlu,mañana:yarın,ventana:pencere,calle:sokak,río:nehir,fuerte:güçlü') };
  const _wotdKey = new Map();
  function lxDailyOf(key, w, prefix) {
    const word = w.w || key.slice(prefix.length);
    const mean = (typeof wMean === 'function' ? wMean(w) : '') || w.m || w.tr || w.t || (Array.isArray(w.senses) && w.senses[0] && (w.senses[0].tr || w.senses[0].m)) || 'Anlamı görmek için dokun';
    const img = (typeof wThumb === 'function' ? wThumb(w) : '') || (Array.isArray(w.imgs) && w.imgs[0]) || w.img || '';
    return { key, word, mean, img };
  }
  function lxPickDailyWordRaw(l, dk) {
    const wordsObj = (typeof D !== 'undefined' && D.words) || {};
    const prefix = l + ':';
    const entries = Object.entries(wordsObj).filter(([k, w]) => k.startsWith(prefix) && w && w.s !== 3);
    if (!entries.length) {
      const L = LX_DAY1[l], d = L ? L[Math.floor(Date.parse(dk + 'T12:00:00Z') / 864e5) % L.length] || L[0] : lxLangSmp(l, 'day'); // v1113: sözlüğü boş kullanıcıda günün kelimesi A1–A2'dir (serendipity değil)
      return { key: null, word: d[0], mean: d[1], img: '' };
    }
    const rich = entries.filter(([, w]) => (typeof picGood === 'function' ? picGood(w) : false) || w.s === 1);
    const pool = rich.length ? rich : entries;
    let hash = 0;
    const seed = dk + ':' + l;
    for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
    const [key, w] = pool[Math.abs(hash) % pool.length];
    const word = w.w || key.slice(prefix.length);
    const mean = (typeof wMean === 'function' ? wMean(w) : '') || w.m || w.tr || w.t || (Array.isArray(w.senses) && w.senses[0] && (w.senses[0].tr || w.senses[0].m)) || 'Anlamı görmek için dokun';
    const img = (typeof wThumb === 'function' ? wThumb(w) : '') || (Array.isArray(w.imgs) && w.imgs[0]) || w.img || '';
    return { key, word, mean, img };
  }

  function lxVocabularyLevel(n, l) {
    const goals = /* v1111 (kılavuz A22, Pilot 28.12: "standart ve her dilde aynı işlesin"): seviye basamakları bütün dillerde aynı; Almancanın ayrı tablosu (v184, LingQ'dan: 690…41745) kaldırıldı */ [500, 1500, 6000, 12000, 20750, 30250];
    const names = [['Beginner 1','Başlangıç 1'],['Beginner 2','Başlangıç 2'],['Intermediate 1','Orta 1'],['Intermediate 2','Orta 2'],['Advanced 1','İleri 1'],['Advanced 2','İleri 2']];
    let index = 0;
    while (index < goals.length - 1 && n >= goals[index]) index++;
    const min = index === 0 ? 0 : goals[index - 1], next = goals[index] || null;
    return { en:names[index][0], tr:names[index][1], min, next, progress:next ? Math.min(100,Math.round(100*(n-min)/(next-min))) : 100 };
  }

  // v1205 (M17, yeni öneriler 4. madde): "Bugünkü plan": günün dört işi tek kartta. Tekrar ve ders yalnız durum gösterir (düğmeleri hemen yukarıda: Tekrara başla, Çalışmaya devam et; aynı düğme iki kez olmaz). Gramer (zayıf konu) ve dünkü hatalar dokununca açılır. Yeni ekran yok (M1).
  function lxPlanMist(l) {
    const out = [], now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime(), y0 = t0 - 864e5, R = D.revlog || [], wrong = new Set(), again = new Set();
    for (let i = R.length - 1; i >= 0; i--) { const r = R[i]; if (!r || r.t < y0) break; if (!r.k || r.k.slice(0, l.length + 1) !== l + ':') continue; if (r.t >= t0) again.add(r.k); else if (r.e === 1) wrong.add(r.k); }
    for (const k of wrong) { const w = D.words[k]; if (w && w.s == 1 && !w.susp && !again.has(k)) out.push(k); }
    return { all: wrong.size, keys: out };
  }
  function lxPlanGram(l) {
    if (typeof GR === 'undefined' || !GR[l] || typeof grSt !== 'function') return null;
    const S = grSt(l), dk = typeof dkey === 'function' ? dkey() : '', T = (typeof grTopics === 'function' ? grTopics(l) : []).filter((t) => !S.off[t.id]), st = (t) => S.t[t.id] || {};
    const gap = T.filter((t) => st(t).gap), weak = T.filter((t) => (st(t).n || 0) >= 4 && (st(t).lv || 1) <= 2).sort((a, b) => (st(a).lv || 1) - (st(b).lv || 1) || (st(b).n || 0) - (st(a).n || 0));
    const top = gap[0] || weak[0] || null;
    /* v1263 (M23): tek cevap tur sayılmaz; tur biter ya da günde 10 soru cevaplanır */ const N = typeof GR_N === 'number' ? GR_N : 10, n = S.dd === dk ? S.dn || 0 : 0;
    return { done: S.df === dk || S.dd === dk && (S.dn == null || n >= N), n, N, tp: top && top.id, name: top && top.name };
  }
  // v1251 (M19, Pilot 01.01.2027: "kullanıcı ne yapacağını bilmiyorsa senin önerilerinle hareket edebilsin"; "Bugünkü planla entegre et, ikisi ayrı olursa fazladan olur"): "Sıradaki adım" ayrı bir kart DEĞİLDİR, Bugünkü plan kartının en üstündeki tek öneridir.
  // Planın yapılmamış işlerinden sırası gelen büyük gösterilir (neden + Başla); öteki işler altında durum satırı olarak kalır, aynı iş kartta iki kez yazmaz. "Başka öner" sıradaki yapılmamış işe geçer. Hesap cihazdadır, yapay zekâ çağrılmaz (O73).
  function lxPlanLesson(l) {
    let last = typeof lxLastLesson === 'function' ? lxLastLesson(l) : null;
    if (last && (last.src === 'pekis' || last.src === 'hikaye') && !(last.pg || last.si)) last = null; // açılmamış pekiştirme / hikâye kendi satırında durur
    if (last && !last.done) return { t: last, half: !!(last.pg || last.si || last.vt) };
    const nx = last && typeof lxContNext === 'function' ? lxContNext(last) : null;
    return nx ? { t: nx, next: 1 } : null;
  }
  function lxPlanStory(l) {
    // v1253 (L59): okunmamış pekiştirme dersi (7 gün) yapay zekâ hikâyesinden (3 gün) önce gelir
    const A = (D.texts || []).filter((t) => t && t.l === l && !t.hkPod && (t.src === 'pekis' && Date.now() - (t.at || 0) < 7 * 864e5 || t.src === 'hikaye' && Date.now() - (t.at || 0) < 3 * 864e5)).map((t) => ({ t, pk: t.src === 'pekis', seen: !!(t.done || t.pg || t.si) }));
    A.sort((x, y) => (x.seen - y.seen) || (y.pk - x.pk) || ((y.t.at || 0) - (x.t.at || 0)));
    return A[0] || null;
  }
  function lxPlanSteps(l, dk, due) {
    const rd = typeof dayVal === 'function' ? (dayVal(dk, 'rd', l) || 0) + (dayVal(dk, 'lt', l) || 0) : 0;
    try { if (window.lxPekis) lxPekis.make(l); } catch (e) {}
    const g = lxPlanGram(l), m = lxPlanMist(l), L = lxPlanLesson(l), S = lxPlanStory(l), n = (x) => x.toLocaleString('tr');
    /* v1263 (M23): ilk gün. Dersi olmayana ders seçtirilir; hiç kelimesi olmayanda Tekrar ve Dünkü hatalar 'bitti' sayılmaz */
    const noL = !(D.texts || []).some((t) => t && t.l === l), noW = !due && !m.all && !rd && !Object.keys(D.words || {}).some((k) => k.startsWith(l + ':'));
    const rows = [
      { id: 'rev', ic: 'review', t: 'Tekrar', na: noW, d: !due && !noW, m: noW ? 'Kelime ekleyince başlar' : due ? n(due) + ' kart bekliyor' : 'Bugünün kartları bitti', why: 'Zamanı gelen kartlar bugün tekrar edilirse unutulmaz.', stat: 1 },
      { id: 'les', ic: 'bookopen', t: 'Ders', d: rd > 0, m: rd > 0 ? 'Bugün okudun' : L ? (L.next ? 'Sıradaki ders: ' : L.half ? 'Kaldığın yerden: ' : 'Dersin: ') + L.t.n : noL ? 'ilk dersini seç' : 'Kaldığın dersten biraz oku', why: noL ? 'Keşfet’te seviyene göre hazır dersler var. Kendi metnini de alttaki + ile ekleyebilirsin.' : L ? (L.half ? 'Yarım kalan dersini bitir.' : L.next ? 'Kursun sıradaki dersi.' : 'Bugün biraz oku ya da dinle.') : 'Kütüphaneden bir ders seç.', stat: 1, half: !!(L && L.half) },
    ];
    if (g) rows.push({ id: 'gram', ic: 'cap', t: 'Gramer', d: g.done, m: g.done ? 'Bugün tur yaptın' : g.n ? 'Bugün ' + g.n + ' / ' + g.N + ' soru' : g.name ? 'Zayıf konu: ' + g.name : 'Kısa bir tur', why: g.name ? 'En çok zorlandığın konudan kısa bir tur.' : 'Birkaç soruluk kısa bir tur.' });
    rows.push({ id: 'mist', ic: 'target', t: 'Dünkü hatalar', na: noW, d: !m.keys.length && !noW, m: noW ? 'Çalışmaya başlayınca gelir' : !m.all ? 'Dün hata yok' : m.keys.length ? n(m.keys.length) + ' kelime yeniden çalışılacak' : 'Hepsini bugün yeniden çalıştın', why: 'Dün yanıldığın kelimeler, taze iken bir kez daha.' });
    if (S) rows.push(S.pk ? { id: 'story', ic: 'dumbbell', t: 'Pekiştirme dersi', d: S.seen, m: S.seen ? 'Okudun: ' + S.t.n : ((S.t.hkS || []).length ? (S.t.hkS || []).length + ' cümle · ' : '') + ((S.t.pkW || []).length ? (S.t.pkW || []).length + ' zayıf kelime' : S.t.n), why: 'Son derslerinde zorlandığın kelimeler, okuduğun cümlelerle bir arada.' } : { id: 'story', ic: 'sparkles', t: 'Sana özel hikâye', d: S.seen, m: S.seen ? 'Okudun: ' + S.t.n : S.t.n, why: 'Zayıf kelimelerin ve hataların kısa bir hikâyede.' });
    return rows;
  }
  // Sıra: yarım ders → tekrar → dünkü hatalar → özel hikâye → gramer → (yeni) ders
  function lxPlanNext(rows) {
    const todo = ['les', 'rev', 'mist', 'story', 'gram'].map((id) => rows.find((r) => r.id === id && !r.d && !r.na)).filter(Boolean);
    const les = todo.find((r) => r.id === 'les');
    if (les && !les.half) { todo.splice(todo.indexOf(les), 1); todo.push(les); }
    if (!todo.length) return { todo, cur: null };
    const sk = window._lxPlanSkip && window._lxPlanSkip.d === (typeof dkey === 'function' ? dkey() : '') ? window._lxPlanSkip.n : 0;
    return { todo, cur: todo[sk % todo.length] };
  }
  window.lxPlanOther = function () { const d = typeof dkey === 'function' ? dkey() : ''; const o = window._lxPlanSkip && window._lxPlanSkip.d === d ? window._lxPlanSkip : { d, n: 0 }; o.n++; window._lxPlanSkip = o; draw(); };
  window.lxPlanGo = function (kind) {
    const l = typeof lang === 'function' ? lang() : D.lang, deck = '@L:' + l;
    if (kind === 'rev') { go('rev'); return; }
    if (kind === 'les' || kind === 'story') { const x = kind === 'story' ? lxPlanStory(l) : lxPlanLesson(l), i = x ? D.texts.indexOf(x.t) : -1; if (i >= 0) openL(i); else if (kind === 'les' && !(D.texts || []).some((t) => t && t.l === l)) go('depo'); else { try { libSet('cont'); } catch (e) { go('lib'); } } return; }
    if (kind === 'gram') { const g = lxPlanGram(l); window.__grFocus = g && g.tp ? { l, tp: g.tp } : null; studyDeckOpen(encodeURIComponent(deck)); mode = 'gram'; q = null; draw(); return; }
    const m = lxPlanMist(l), ws = m.keys.map((k) => D.words[k]).filter(Boolean);
    if (!ws.length) return;
    studyDeckOpen(encodeURIComponent(deck)); window.lxPlanOnly = { d: deck, w: new Set(ws) }; mode = 'learn'; q = null; draw();
  };
  function lxPlanHtml(l, dk, due) {
    const rows = lxPlanSteps(l, dk, due), nx = lxPlanNext(rows), cur = nx.cur;
    const on = rows.filter((r) => !r.na), dn = on.filter((r) => r.d).length, all = dn === on.length, ico = (r) => `<span class="lx-plan-ic" aria-hidden="true">${lxIcon(r.ic || 'check', 'solo')}</span>`;
    /* v1252 (M20): üstteki "Tekrara başla" kalktı; yapılmamış her satır ve Tekrar satırı dokununca açılır. v1253 (M21): her işin kendi simgesi, biten işte yeşil onay, başlıkta iş başına bir dilim */
    const row = (r) => { const inner = `${ico(r)}<span class="lx-plan-tx"><b>${lxEsc(r.t)}</b><small>${lxEsc(r.m)}</small></span>`, end = r.d ? `<span class="lx-plan-ok" aria-hidden="true">${lxIcon('check', 'solo')}</span>` : '<span class="lx-chev" aria-hidden="true">›</span>'; if (r.na) return `<div class="lx-plan-row na" role="listitem" aria-label="${lxEsc(r.t + ': ' + r.m)}">${inner}</div>`; return !r.d || r.id === 'rev' ? `<button type="button" class="lx-plan-row${r.d ? ' done' : ''}" data-plan="${r.id}" onclick="lxPlanGo('${r.id}')" aria-label="${lxEsc(r.t + ': ' + r.m + (r.d ? ', bitti' : ''))}">${inner}${end}</button>` : `<div class="lx-plan-row done" role="listitem" aria-label="${lxEsc(r.t + ': ' + r.m + ', bitti')}">${inner}${end}</div>`; };
    const L = all ? lxPlanLesson(l) : null;
    const next = cur ? `<div class="lx-plan-next" data-next="${cur.id}"><div class="lx-plan-nh">${ico(cur)}<span class="lx-plan-nt"><span class="lx-plan-tag">Sıradaki adım</span><b>${lxEsc(cur.t + (cur.m ? ': ' + cur.m : ''))}</b></span></div><small>${lxEsc(cur.why)}</small><div class="lx-plan-act"><button type="button" class="lx-plan-start" onclick="lxPlanGo('${cur.id}')" aria-label="${lxEsc('Başla: ' + cur.t)}">Başla</button>${nx.todo.length > 1 ? '<button type="button" class="lx-plan-other" onclick="lxPlanOther()">Başka öner</button>' : ''}</div></div>` : L && L.t ? `<div class="lx-plan-next more" data-next="more"><div class="lx-plan-nh"><span class="lx-plan-ic" aria-hidden="true">${lxIcon('bookopen', 'solo')}</span><span class="lx-plan-nt"><span class="lx-plan-tag">İstersen devam et</span><b>${lxEsc(L.t.n)}</b></span></div><small>Bugünün planı bitti. Canın isterse bir ders daha.</small><div class="lx-plan-act"><button type="button" class="lx-plan-start" onclick="lxPlanGo('les')" aria-label="Dersi aç">Aç</button></div></div>` : '';
    const rest = rows.filter((r) => r !== cur);
    const seg = `<div class="lx-plan-seg" aria-hidden="true">${on.map((r) => `<i class="${r.d ? 'on' : r === cur ? 'cur' : ''}"></i>`).join('')}</div>`;
    // v1253 (L59): pekiştirme dersine giden yol — her biten ders bir nokta, 5'inde ders kurulur
    let road = '';
    try { if (window.lxPekis) { const c = lxPekis.count(l), E = lxPekis.every; road = `<div class="lx-plan-road" aria-label="Pekiştirme dersine ${E - c} ders kaldı"><span class="lx-plan-dots" aria-hidden="true">${Array.from({ length: E }, (_, i) => `<i class="${i < c ? 'on' : ''}"></i>`).join('')}</span><small>${c >= E ? 'Pekiştirme dersi hazırlanıyor' : c ? `Pekiştirme dersine <b>${E - c}</b> ders kaldı` : `Her <b>${E}</b> biten derste sana özel pekiştirme dersi`}</small></div>`; } } catch (e) {}
    return `<section class="lx-plan${all ? ' all' : ''}" aria-label="Bugünkü plan"><div class="lx-plan-h"><b>${all ? 'Bugünkü plan tamam' : 'Bugünkü plan'}</b><span>${dn} / ${on.length}</span></div>${seg}${next}<div class="lx-plan-rows" role="list">${rest.map(row).join('')}</div>${road}</section>`;
  }

  window.lxRenderHome = function lxRenderHome() {
    if (D && D.bk !== undefined) { try { delete D.bk; save(); } catch (e) {} } // eski Bilgi Kartları ayarı (kaldırıldı)
    if (typeof D === 'undefined') return '';
    const l = typeof lang === 'function' ? lang() : (D.lang || 'en');
    const dk = typeof dkey === 'function' ? dkey() : new Date().toISOString().slice(0, 10);
    const cn = typeof coins === 'function' ? coins(dk, l) : 0;
    const g = Math.max(1, typeof cgoal === 'function' ? cgoal() : (D.cgoal || 50));
    const pct = Math.min(100, Math.round((100 * cn) / g));
    const st = typeof streak === 'function' ? streak(l) : 0;
    const k = typeof counts === 'function' ? counts('@L:' + l) : { n: 0, l: 0, r: 0 };
    const due = (k.n || 0) + (k.l || 0) + (k.r || 0);
    const newToday = typeof dayVal === 'function' ? dayVal(dk, 'lq', l) : (k.n || 0);
    const wotdDay = lxCalendarDay();
    const wotd = lxPickDailyWord(l, wotdDay);
    const wotdDone = lxIsDailyWordReviewed(l, wotdDay);
    lxScheduleMidnightRefresh();
    const daily = wotd.key && D.words[wotd.key];
    window.__lxWotd = { key: wotd.key, word: wotd.word, lang: l, mean: wotd.mean, img: wotd.img, example: daily && (daily.ex || daily.s || '') };

    const r = 34;
    const circ = +(2 * Math.PI * r).toFixed(2);
    const offset = +(circ * (1 - pct / 100)).toFixed(2);

    // v767: ana sayfadaki açılır dil menüsü geri geldi (yalnız burada); bütün diller tek listeden (LX_APP_LANGS), kelime sayılarıyla
    try { memo('lxlangs', () => lxLangsInit()); } catch (e) {}
    const cnt = memo('homecnt', () => { const o = { kn: {} }; for (const key in D.words || {}) { const p = key.slice(0, 2), word = D.words[key]; o[p] = (o[p] || 0) + 1; if (word && word.s == 2) o.kn[p + ':'] = (o.kn[p + ':'] || 0) + 1; } return o; });
    const langRows = LX_APP_LANGS;
    const langRow = langRows.find(x => x[0] === l) || langRows[0];
    const LX_FLAGS = lxLangMap('f');
    // v798: sayı, sözlükteki toplam değil BİLİNEN kelime (seviye kartıyla aynı sayım)
    const knownOf = k => typeof knownRoots === 'function' ? knownRoots(k) : (cnt.kn[k + ':'] || 0);
    const activeLangCount = knownOf(l);
    const knownCount = typeof knownRoots === 'function' ? knownRoots(l) : (cnt.kn[l + ':'] || 0);
    const level = lxVocabularyLevel(knownCount, l);

    return `
      <section class="lx-dash" aria-label="Lexora özet">
        <div class="lx-topbar">
          <div class="lx-header-row">
            <div class="lx-brand-stack">
              <div class="lx-avatar"><img src="lexora-192-v3.png" alt="Lexora" width="72" height="72"></div>
              <div class="lx-sub">Öğren. Hatırla. Ustalaş.</div>
            </div>
            <div class="lx-header-right">
              <div class="lx-greet-window" aria-label="${lxEsc(lxGreeting())}">
                <div class="lx-greet-track"><span>${lxEsc(lxGreeting())}</span></div>
              </div>
              <div class="lx-top-actions">
                <details class="lx-language">
                  <summary class="lx-lang-current" aria-label="Dil seçimi: ${lxEsc(langRow[2])}, ${activeLangCount} bilinen kelime">
                    <span aria-hidden="true">${LX_FLAGS[l] || ''}</span><b>${langRow[1]}</b><span class="lx-lang-count">${activeLangCount.toLocaleString('tr')}</span><span class="lx-lang-caret" aria-hidden="true">${lxIcon('chevron','solo')}</span>
                  </summary>
                  <div class="lx-language-menu" role="group" aria-label="Dil seç">
                    ${langRows.map(([k, s, n]) => `<button type="button" data-l="${k}" class="${l === k ? 'selected' : ''}" aria-pressed="${l === k}" onclick="lxSetLanguage('${k}')"><span>${LX_FLAGS[k] || ''} ${n}</span><b>${knownOf(k).toLocaleString('tr')} bilinen</b></button>`).join('')}
                    <button type="button" class="lx-lang-add" onclick="lxLangSheet()">${lxIcon('plus')}<span>Dil ekle</span></button>
                  </div>
                </details>
                <button type="button" class="lx-icon-btn" aria-label="Tema ve renk seç" title="Tema ve renk" onclick="if(typeof openThemeSheet==='function')openThemeSheet();else if(typeof cycleTheme==='function')cycleTheme()">${lxIcon('palette','solo')}</button>
                
                <button type="button" class="lx-icon-btn" aria-label="Ayarlar" onclick="go('settings')">${lxIcon('gear','solo')}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="lx-hero">
          <svg class="lx-hero-scenery" viewBox="0 0 360 150" preserveAspectRatio="none" aria-hidden="true">
            <path d="M165 150 L232 68 L285 118 L322 80 L360 124 L360 150 Z" fill="#0f8b8d" opacity="0.16"/>
            <path d="M210 150 L278 88 L335 135 L360 112 L360 150 Z" fill="#0b1f3a" opacity="0.18"/>
          </svg>
          <div class="lx-hero-head"><span>Bugünkü öğrenmen</span><button type="button" class="lx-level-chip" onclick="go('stats')" aria-label="Seviye ${level.tr} (${level.en}), ${knownCount.toLocaleString('tr')} bilinen kelime. İstatistikleri aç"><span class="lx-level-medal" aria-hidden="true"><svg viewBox="0 0 44 48"><path d="M9 2h10l5 17-8 4L7 9z" fill="#35a6a0"/><path d="M25 2h10l-1 7-9 14-8-4z" fill="#e26a58"/><path d="M12 2h6l4 13-5 3z" fill="#67d1c7"/><path d="M27 2h6l-8 16-5-3z" fill="#f29a7f"/><circle cx="22" cy="28" r="15" fill="#d9a633" stroke="#f5d985" stroke-width="2"/><circle cx="22" cy="28" r="11" fill="#f0bf4f"/><path d="m22 19 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="#fff4c2"/></svg></span><span class="lx-level-copy"><small>${lxEsc(level.tr)}</small><b>${level.en}</b><em>${knownCount.toLocaleString('tr')}${level.next ? ' / ' + level.next.toLocaleString('tr') : ''} kelime</em><i><span style="width:${level.progress}%"></span></i></span></button></div>
          <div class="lx-hero-body">
            <div class="lx-ring-wrap">
              <svg viewBox="0 0 84 84" aria-hidden="true">
                <circle class="lx-ring-track" cx="42" cy="42" r="${r}"></circle>
                <circle class="lx-ring-fill" cx="42" cy="42" r="${r}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"></circle>
              </svg>
              <div class="lx-ring-val">%${pct}</div>
            </div>
            <div class="lx-hero-info">
              <div class="lx-hero-count" aria-label="${cn} / ${g} coin">${cn} / ${g}</div>
              <div class="lx-hero-meta">${pct >= 100 ? 'Hedef tamam' : `${Math.max(0, g - cn)} coin kaldı`}</div>
            </div>
          </div>
        <div class="lx-hero-stats lx-hs3" role="group" aria-label="Günlük öğrenme özeti">
          <button type="button" class="lx-hero-stat" onclick="go('stats')" aria-label="${st} günlük seri"><span class="lx-stat-icon">${lxIcon('flame','solo')}</span><small>Seri</small><b>${st}</b></button>
          <button type="button" class="lx-hero-stat" onclick="lxOpenNew()" aria-label="${newToday} yeni kelime"><span class="lx-stat-icon">${lxIcon('star','solo')}</span><small>Yeni</small><b>${newToday}</b></button>
          <button type="button" class="lx-hero-stat" onclick="lxOpenKnown()" aria-label="${knownCount} bilinen kelime"><span class="lx-stat-icon">${lxIcon('check','solo')}</span><small>Bilinen</small><b>${knownCount.toLocaleString('tr')}</b></button>
        </div>
        </div>

${lxPlanHtml(l, dk, due)}
${wotdDone ? '' : `<div class="lx-wotd">
          <button type="button" class="lx-wotd-main" onclick="lxOpenDailyWord()" aria-label="Günün kelimesini aç: ${lxEsc(wotd.word)}">
            <div class="lx-wotd-thumb">
              ${wotd.img ? `<span class="lx-wotd-letter">${lxEsc(wotd.word.slice(0, 1).toUpperCase())}</span><img data-img="${lxEsc(wotd.img)}" alt="${lxEsc(wotd.word)}" onload="this.previousElementSibling&&(this.previousElementSibling.style.display='none')">` : lxEsc(wotd.word.slice(0, 1).toUpperCase())}
            </div>
            <div class="lx-wotd-body">
              <div class="lx-wotd-kicker">Günün kelimesi</div>
              <div class="lx-wotd-word">${lxEsc(wotd.word)}</div>
              <div class="lx-wotd-mean">${lxEsc(wotd.mean)}</div>
            </div>
            <span class="lx-chev" aria-hidden="true">›</span>
          </button>
          <button type="button" class="lx-tts-btn" aria-label="Kelimeyi seslendir" onclick="lxSpeakDailyWord()">${lxIcon('speaker','solo')}</button>
        </div>`}
      </section>`;
  };

  // Non-invasive hook: prepend Lexora Home dashboard at the top of libScreen(v)
  function wrapLibScreen() {
    if (typeof window.libScreen !== 'function' || window.libScreen.__lxWrapped) return;
    const orig = window.libScreen;
    window.libScreen = function (v) {
      orig(v);
      if (v && !v.querySelector('.lx-dash') && (typeof libView === 'undefined' || libView === 'home')) {
        v.insertAdjacentHTML('afterbegin', window.lxRenderHome());
        // v894: "şimdi ne yapacağım?" → kaldığın ders başlık çubuğunun hemen altında, bugünün özeti ondan sonra
        const dash = v.querySelector('.lx-dash'), topb = dash && dash.querySelector('.lx-topbar'), cs = v.querySelector(':scope > .lx-cont-sec'), cr = v.querySelector(':scope > .lx-controw');
        if (topb && cs && cr) { topb.after(cs, cr); dash.classList.add('lx-has-cont'); }
        const shortcuts = Array.from(v.children).filter((el) => el.classList && el.classList.contains('lx-plcard')).slice(0, 2);
        if (shortcuts.length === 2) {
          const group = document.createElement('div');
          group.className = 'lx-home-shortcuts';
          shortcuts[0].before(group);
          shortcuts.forEach((el) => group.appendChild(el));
        }
        const recent = Array.from(v.querySelectorAll(':scope > .sec')).find((el) => /Son eklenen dersler/i.test(el.textContent || ''));
        if (recent) recent.classList.add('lx-home-section');
        if (typeof fill === 'function') fill();
      }
    };
    window.libScreen.__lxWrapped = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wrapLibScreen);
  } else {
    wrapLibScreen();
  }
})();

/* === Lexora Add Screen Redesign === */
(function () {
  /* v1157: lxGenAiLesson hata yolunda lxEsc yoktu (ReferenceError, hata mesajı hiç görünmüyordu) */
  const lxEsc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ADD_TABS = [
    ['video', '🎬', 'Video'],
    ['text', '📝', 'Metin'],
    ['file', '📄', 'Dosya'],
    ['vocab', '🃏', 'Kelime']
  ];
  let aiLevel = 'B1';
  let aiLen = 'medium';

  function curLang() {
    return (typeof lang === 'function' ? lang() : (typeof D !== 'undefined' && D.lang) || 'en');
  }

  function classifyCard(el) {
    const txt = (el.textContent || '').toLowerCase();
    if (el.classList.contains('lx-youtube-import') || el.querySelector('#lessonYtUrl') || el.classList.contains('lx-add-video')) return 'video';
    if (el.querySelector('#t') || el.querySelector('#n')) return 'text';
    if (el.querySelector('#c') || el.querySelector('#lessonWebUrl')) return el.querySelector('#c') ? 'vocab' : 'text';
    if (el.querySelector('#ankiIm') || txt.includes('.apkg') || txt.includes('lingq') || txt.includes('.csv')) return 'vocab';
    if (el.querySelector('#im') || txt.includes('pdf') || txt.includes('epub') || txt.includes('dosyadan')) return 'file';
    return 'file';
  }

  const SEGS = [['own', 'Kendi dersini oluştur'], ['stream', 'Videolar']];
  const SRC = {
    paste: ['own', 'text', 'Metin yapıştır', 'Kopyaladığın metni yapıştır ya da kendin yaz', 'Metin'],
    web: ['own', 'link', 'Web sayfası', 'Makale veya haber bağlantısından reklamsız metin', 'Web'],
    file: ['own', 'file', 'Metin dosyaları ve e-kitaplar', 'PDF, EPUB, DOCX, TXT, SRT, JSON ve daha fazlası', 'Dosya'],
    ai: ['own', 'sparkles', 'Yapay zekâ dersi', 'Konu ve seviyene göre Türkçe çevirili ders üret', 'Yapay zekâ'],
    yt: ['stream', 'video', 'YouTube', 'Altyazılı bir videodan zaman damgalı ders', 'YouTube'],
    vid: ['stream', 'play', 'Video ile çalış', 'YouTube, video dosyası ve altyazı ile oynatıcıda çalış', 'Video'],
    anki: ['vocab', 'cards', 'Anki destesi', '.apkg dosyasından resimli kartlar', 'Anki'],
    lingq: ['vocab', 'table', 'LingQ kelimeleri', 'LingQ’dan dışa aktarılan .csv dosyası', 'LingQ'],
    list: ['vocab', 'clipboard', 'Kelime listesi', 'Kelime, Türkçe, İngilizce, örnek (csv/txt)', 'Liste']
  };
  const LEGACY = { video: 'yt', text: 'paste', file: 'file', vocab: 'anki' };
  const BADGE = { file: 'DOSYA', ai: 'AI' };

  function srcOf(el) {
    if (el.classList.contains('lx-youtube-import') || el.querySelector('#lessonYtUrl') || el.classList.contains('lx-add-video')) return 'yt';
    if (el.classList.contains('lx-ai-card')) return 'ai';
    if (el.querySelector('#lessonWebUrl')) return 'web';
    if (el.querySelector('#t') || el.querySelector('#n')) return 'paste';
    if (el.querySelector('#lxDrop') || el.querySelector('#im')) return 'file';
    const txt = (el.textContent || '').toLowerCase();
    if (txt.includes('anki destesi')) return 'anki';
    if (txt.includes('lingq kelimeleri')) return 'lingq';
    if (el.querySelector('#c') || txt.includes('kelime listesi')) return 'list';
    return 'file';
  }

  function srcRows(seg) {
    return Object.keys(SRC).filter((k) => SRC[k][0] === seg).map((k) => {
      const [, ic, ti, su] = SRC[k];
      const bd = BADGE[k] ? `<em class="lx-src-bd">${BADGE[k]}</em>` : '';
      const act = k === 'vid' ? "go('vid')" : `lxOpenAddSrc('${k}')`;
      return `<button type="button" class="lx-src" data-src="${k}" onclick="${act}"><span class="lx-src-ico">${lxIcon(ic)}</span>` +
        `<span class="lx-src-tx"><b>${ti}${bd}</b><small>${su}</small></span>${lxIcon('chevron', 'lx-src-go')}</button>`;
    }).join('');
  }

  window.lxAddRefresh = function lxAddRefresh() {
    const root = document.querySelector('.lx-add');
    if (!root) return;
    const src = window._lxAddSrc && SRC[window._lxAddSrc] ? window._lxAddSrc : null;
    // Only lesson groups belong in the + menu; direct data-center routes still use SRC.
    const seg = SEGS.some(([k]) => k === window._lxAddSeg) ? window._lxAddSeg : (src && SRC[src][0] === 'stream' ? 'stream' : 'own');
    const head = root.querySelector('.lx-add-head');
    const list = root.querySelector('.lx-srcwrap');
    if (head) {
      head.innerHTML = src
        ? `<div class="lx-add-head-row"><button type="button" class="lx-back" aria-label="Kaynaklara dön" onclick="lxAddBack()">${lxIcon('back')}</button><div><h2>${SRC[src][2]}</h2><p>${SRC[src][3]}</p></div></div>`
        : '<div class="lx-addhero"><h2>Gerçek ilerleme, <span>gerçek içerikle</span> başlar.</h2><p>Sevdiğin içeriklerden kendi derslerini oluştur.</p></div>';
    }
    if (list) {
      list.hidden = !!src;
      list.querySelectorAll('.lx-seg button').forEach((b) => b.classList.toggle('on', b.dataset.seg === seg));
      const box = list.querySelector('.lx-srclist');
      if (box) box.innerHTML = srcRows(seg) + (seg === 'stream'
        ? '<p class="lx-src-note">Netflix ve Prime Video doğrudan alınamaz; altyazı dosyasını (.srt) “Metin dosyaları” ile ekleyebilirsin.</p>' : '');
    }
    root.querySelectorAll('[data-add-src]').forEach((el) => { el.hidden = !src || el.dataset.addSrc !== src; });
    const tb = root.querySelector('.lx-add-target');
    if (tb) tb.hidden = !src;
    if (typeof lxIconize === 'function') lxIconize(root);
    if (typeof lxAddTidy === 'function') { try { lxAddTidy(root); } catch (e) {} }
  };
  window.lxOpenAddSrc = function (src) {
    window._lxAddSrc = SRC[src] ? src : null;
    window._lxAddSeg = null;
    lxAddRefresh();
    scrollTo(0, 0);
  };
  window.lxAddBack = function () { window._lxAddSrc = null; lxAddRefresh(); };
  window.lxAddSeg = function (g) { window._lxAddSeg = g; window._lxAddSrc = null; lxAddRefresh(); };
  // Eski çağrılar (video / text / file / vocab) yeni kaynaklara yönlenir
  window.lxSetAddTab = function lxSetAddTab(t) {
    window._lxAddTab = t;
    window.lxOpenAddSrc(LEGACY[t] || (SRC[t] ? t : 'paste'));
  };

  window.lxUpdateTextStats = function lxUpdateTextStats() {
    const ta = document.getElementById('t');
    const box = document.getElementById('lxTextStats');
    if (!ta || !box) return;
    const raw = ta.value.trim();
    if (!raw) {
      box.innerHTML = '<span>Metin yapıştırdığında kelime sayısı, okuma süresi ve yeni kelimeler burada görünür.</span>';
      return;
    }
    const words = raw.match(/[\p{L}'-]+/gu) || [];
    const total = words.length;
    const mins = Math.max(1, Math.round(total / 170));
    const l = curLang();
    const seen = new Set();
    let known = 0;
    let fresh = 0;
    const dict = (typeof D !== 'undefined' && D.words) || {};
    for (const w of words) {
      const k = l + ':' + w.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      const entry = dict[k];
      if (entry && (entry.s === 2 || entry.s === 3)) known++;
      else fresh++;
    }
    box.innerHTML = `<span>📝 <b>${total}</b> kelime</span><span>⏱ ~<b>${mins}</b> dk</span><span>🔵 <b>${fresh}</b> yeni</span><span>✓ <b>${known}</b> bilinen</span>`;
  };

  window.lxSmartPaste = async function lxSmartPaste() {
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) {
        if (typeof toast === 'function') toast('Bu tarayıcı pano erişimini desteklemiyor; kutuya elle yapıştırabilirsin.');
        return;
      }
      const txt = (await navigator.clipboard.readText() || '').trim();
      if (!txt) {
        if (typeof toast === 'function') toast('Pano boş.');
        return;
      }
      if (/(?:youtube\.com|youtu\.be)\//i.test(txt)) {
        window.lxSetAddTab('video');
        const inp = document.getElementById('lessonYtUrl');
        if (inp) { inp.value = txt; inp.focus(); }
        if (typeof toast === 'function') toast('🎬 YouTube bağlantısı yapıştırıldı');
      } else {
        window.lxSetAddTab('text');
        const ta = document.getElementById('t');
        if (ta) { ta.value = txt; ta.focus(); window.lxUpdateTextStats(); }
        if (typeof toast === 'function') toast('📝 Metin yapıştırıldı');
      }
    } catch (e) {
      if (typeof toast === 'function') toast('Pano okunamadı; kutuya dokunup yapıştırabilirsin.');
    }
  };

  window.lxPickAiLevel = function lxPickAiLevel(lv, btn) {
    aiLevel = lv;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
    }
  };

  window.lxPickAiLen = function lxPickAiLen(ln, btn) {
    aiLen = ln;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === btn));
    }
  };

  function lxBuildAiLessonPrompt(topic) {
    const l = curLang();
    const langName = lxLangEn(l);
    const targetWords = aiLen === 'short' ? '110-140' : aiLen === 'long' ? '300-360' : '190-240';
    return (
      'Write an engaging, natural ' + langName + ' reading lesson at CEFR ' + aiLevel +
      ' level about: "' + topic + '". Target length: ' + targetWords + ' words.\n' +
      'Return ONLY valid JSON (no markdown, no explanation) in this exact format:\n' +
      '{"title":"Short lesson title in ' + langName + '","sentences":[{"text":"Sentence 1 in ' + langName + '","tr":"Natural Turkish translation 1"}]}'
    );
  }

  function lxParseLessonJson(raw) {
    let s = String(raw || '').trim();
    s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    const a = s.indexOf('{');
    const b = s.lastIndexOf('}');
    if (a !== -1 && b > a) s = s.slice(a, b + 1);
    return JSON.parse(s);
  }

  function lxSaveAndOpenAiLesson(res, topic) {
    const sents = res && Array.isArray(res.sentences) ? res.sentences.filter((s) => s && s.text) : [];
    if (!sents.length) throw new Error('Geçerli cümle listesi bulunamadı.');
    const l = curLang();
    const text = sents.map((s) => String(s.text).trim()).join(' ');
    const trs = {};
    sents.forEach((s, i) => { if (s.tr) trs[i] = String(s.tr).trim(); });
    const lesson = {
      id: typeof uid === 'function' ? uid('t') : 't_' + Date.now(),
      l,
      n: (res.title && String(res.title).trim()) || (topic + ' (' + aiLevel + ')'),
      t: text,
      trs,
      src: 'ai'
    };
    D.texts.push(lesson);
    if (typeof setLast === 'function') setLast(l);
    D.vtr = true;
    if (typeof save === 'function') save();
    if (typeof queueLessonCovers === 'function') queueLessonCovers([lesson]);
    if (typeof toast === 'function') toast('✨ Ders Türkçe çevirileriyle hazır!');
    if (typeof openL === 'function') openL(D.texts.length - 1);
  }

  async function lxCallAiJsonWithFallback(prompt) {
    const cfg = typeof aiCfg === 'function' ? aiCfg() : {};
    const primary = typeof aiProv === 'function' ? aiProv() : (cOn(cfg) ? 'claude' : 'gemini');
    const order = primary === 'claude' ? ['claude', 'gemini'] : ['gemini', 'claude'];
    let lastErr = null;
    for (const pv of order) {
      if (pv === 'claude' && !cOn(cfg)) continue;
      if (pv === 'gemini' && !cfg.key) continue;
      const prevProv = cfg.prov;
      try {
        if (typeof aiSave === 'function') {
          const tmp = Object.assign({}, cfg, { prov: pv });
          aiSave(tmp);
        }
        const res = await aiJson(prompt);
        return res;
      } catch (e) {
        lastErr = e;
      } finally {
        if (typeof aiSave === 'function') {
          const restore = Object.assign({}, aiCfg(), { prov: prevProv });
          aiSave(restore);
        }
      }
    }
    throw lastErr || new Error('API anahtarı bulunamadı.');
  }

  window.lxGenAiLesson = async function lxGenAiLesson() {
    const topicEl = document.getElementById('lxAiTopic');
    const btn = document.getElementById('lxAiGo');
    const st = document.getElementById('lxAiStatus');
    const topic = (topicEl && topicEl.value.trim()) || '';
    if (!topic) {
      if (typeof toast === 'function') toast('Önce bir konu yaz (ör. Havalimanında pasaport kontrolü).');
      if (topicEl) topicEl.focus();
      return;
    }
    if (typeof aiJson !== 'function' || typeof aiCfg !== 'function' || !(aiCfg().key || cOn())) {
      if (st) st.innerHTML = '⚠️ API anahtarı yok. Aşağıdaki <b>📋 Gemini / Claude için kopyala</b> ile ücretsiz olarak da oluşturabilirsin.';
      return;
    }
    const l = curLang();
    const langName = lxLangTr(l);
    if (btn) btn.disabled = true;
    if (st) st.textContent = '✨ ' + langName + ' (' + aiLevel + ') dersi ve Türkçe çevirileri hazırlanıyor...';
    try {
      const prompt = lxBuildAiLessonPrompt(topic);
      const res = await lxCallAiJsonWithFallback(prompt);
      lxSaveAndOpenAiLesson(res, topic);
    } catch (e) {
      const msg = String((e && e.message) || e || '');
      const isCredit = /credit|quota|billing|prepay|limit/i.test(msg);
      if (st) {
        st.innerHTML = (isCredit
          ? '⚠️ <b>API kredisi/kotası dolu.</b> Hiç kredi harcamadan aşağıdaki <b>📋 Gemini / Claude için kopyala</b> düğmesiyle dersi anında üretebilirsin.'
          : '⚠️ Ders oluşturulamadı: ' + lxEsc(msg)) +
          ' <button type="button" class="lx-inline-link" onclick="go(\'settings\')">⚙️ API Ayarları</button>';
      }
      const det = document.getElementById('lxAiBridgeDet');
      if (det) det.open = true;
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  window.lxCopyAiLessonPrompt = async function lxCopyAiLessonPrompt() {
    const topicEl = document.getElementById('lxAiTopic');
    const st = document.getElementById('lxAiStatus');
    const topic = (topicEl && topicEl.value.trim()) || '';
    if (!topic) {
      if (typeof toast === 'function') toast('Önce bir konu yaz.');
      if (topicEl) topicEl.focus();
      return;
    }
    const prompt = lxBuildAiLessonPrompt(topic);
    const det = document.getElementById('lxAiBridgeDet');
    if (det) det.open = true;
    try {
      await navigator.clipboard.writeText(prompt);
      if (typeof toast === 'function') toast('📋 Kopyalandı! Gemini veya Claude sohbetine yapıştır, cevabı aşağıya yapıştır.');
      if (st) st.textContent = '✅ Komut kopyalandı. Gemini/Claude cevabını aşağıdaki kutuya yapıştırıp "Cevaptan dersi oluştur"a bas.';
    } catch (_) {
      const ta = document.getElementById('lxAiJson');
      if (ta) { ta.value = prompt; ta.select(); }
      if (typeof toast === 'function') toast('Kutudaki komutu kopyalayıp Gemini/Claude\'a yapıştır.');
    }
  };

  window.lxApplyAiLessonJson = function lxApplyAiLessonJson() {
    const ta = document.getElementById('lxAiJson');
    const st = document.getElementById('lxAiStatus');
    const topicEl = document.getElementById('lxAiTopic');
    const raw = (ta && ta.value.trim()) || '';
    if (!raw) {
      if (typeof toast === 'function') toast('Önce Gemini/Claude\'dan gelen cevabı kutuya yapıştır.');
      if (ta) ta.focus();
      return;
    }
    try {
      const res = lxParseLessonJson(raw);
      lxSaveAndOpenAiLesson(res, (topicEl && topicEl.value.trim()) || 'AI Dersi');
      if (ta) ta.value = '';
    } catch (e) {
      if (st) st.textContent = '⚠️ Cevap okunamadı: JSON formatının tamamını yapıştırdığından emin ol (' + (e.message || e) + ')';
    }
  };

  window.lxEnhanceAdd = function lxEnhanceAdd() {
    const root = document.querySelector('.lx-add');
    if (!root || root.dataset.lxEnhanced) return;
    root.dataset.lxEnhanced = '1';

    const head = root.querySelector('.lx-add-head');
    // 2. Fix EN/DE -> EN/DE/RU note and wrap target language + course into one compact bar
    const fields = root.querySelector('.lx-add-fields');
    if (!fields) return;
    const langNote = fields.querySelector('.lx-langnote');
    const csw = fields.querySelector('#csw');
    if (langNote) {
      langNote.innerHTML = langNote.innerHTML.replace('EN/DE', 'EN · DE · RU');
    }
    const targetBar = document.createElement('div');
    targetBar.className = 'lx-add-target';
    if (langNote) targetBar.append(langNote);
    if (csw) targetBar.append(csw);

    // 3. Kaynak seçici (Linko tarzı): segmentler + satır listesi
    const srcWrap = document.createElement('div');
    srcWrap.className = 'lx-srcwrap';
    srcWrap.innerHTML = '<div class="lx-seg" role="tablist">' + SEGS.map(([k, l]) =>
      `<button type="button" role="tab" data-seg="${k}" onclick="lxAddSeg('${k}')">${l}</button>`).join('') +
      '</div><div class="lx-srclist"></div>';
    root.insertBefore(srcWrap, fields);

    // Move top "Video ile çalış" button inside fields so it lives cleanly under Video tab
    const topVidBtn = root.querySelector(':scope > .lx-add-video');
    if (topVidBtn) {
      topVidBtn.dataset.addSrc = 'yt';
      fields.append(topVidBtn);
    }

    // Classify all existing cards inside fields without removing any ID or handler
    Array.from(fields.children).forEach((child) => {
      if (child.tagName === 'INPUT' && child.type === 'hidden') return;
      if (child.dataset.addSrc) return;
      child.dataset.addSrc = srcOf(child);
    });

    // The cards that follow the fields block are siblings of it, not children: classify them too,
    // otherwise the tab bar hides nothing and every card shows under every tab.
    Array.from(root.children).forEach((child) => {
      if (child === head || child === fields || child === srcWrap || child.dataset.addSrc || child.classList.contains('lx-add-video')) return;
      child.dataset.addSrc = srcOf(child);
    });

    // Insert targetBar and tabBar cleanly at top of fields
    fields.prepend(targetBar);

    // 4. Add Live Word & Reading Time stats to Text card
    const ta = fields.querySelector('#t');
    if (ta && !document.getElementById('lxTextStats')) {
      const stats = document.createElement('div');
      stats.id = 'lxTextStats';
      stats.className = 'lx-text-stats';
      ta.insertAdjacentElement('afterend', stats);
      ta.addEventListener('input', window.lxUpdateTextStats);
      window.lxUpdateTextStats();
    }

    // 5. Add AI Lesson Generator card inside Text tab
    const aiCard = document.createElement('div');
    aiCard.className = 'box lx-bak-card lx-ai-card';
    aiCard.dataset.addSrc = 'ai';
    aiCard.innerHTML =
      '<div class="lx-ai-badge">✨ Yapay Zekâ</div>' +
      '<b>Konu ve seviyeye göre ders üret</b>' +
      '<small class="lx-add-desc">Seçili dilde, Türkçe cümle çevirileriyle hazır okuma dersi oluşturur.</small>' +
      '<input id="lxAiTopic" placeholder="Örn: Havalimanında pasaport kontrolü, kahve siparişi...">' +
      '<div class="lx-pill-label">Seviye</div>' +
      '<div class="lx-level-pills">' +
      ['A1', 'A2', 'B1', 'B2', 'C1'].map((lv) =>
        `<button type="button" class="${lv === aiLevel ? 'on' : ''}" onclick="lxPickAiLevel('${lv}',this)">${lv}</button>`
      ).join('') +
      '</div>' +
      '<div class="lx-pill-label">Uzunluk</div>' +
      '<div class="lx-level-pills">' +
      [['short', 'Kısa (~120)'], ['medium', 'Orta (~220)'], ['long', 'Uzun (~350)']].map(([k, lbl]) =>
        `<button type="button" class="${k === aiLen ? 'on' : ''}" onclick="lxPickAiLen('${k}',this)">${lbl}</button>`
      ).join('') +
      '</div>' +
      '<button type="button" id="lxAiGo" class="lx-btn lx-btn-primary" onclick="lxGenAiLesson()">✨ Dersi oluştur ve aç</button>' +
      '<div id="lxAiStatus" class="lx-bak-msg" role="status" aria-live="polite"></div>' +
      '<details id="lxAiBridgeDet" class="lx-ai-bridge"><summary>💬 Ücretsiz Gemini / Claude sohbetiyle üret (kredisiz)</summary>' +
      '<small class="lx-add-desc">API kredin yoksa: 1) Komutu kopyala → 2) Gemini/Claude uygulamasına yapıştır → 3) Gelen cevabı buraya yapıştırıp dersi aç.</small>' +
      '<button type="button" class="lx-btn lx-btn-secondary" onclick="lxCopyAiLessonPrompt()">📋 Gemini / Claude için kopyala</button>' +
      '<textarea id="lxAiJson" rows="3" placeholder="Gemini veya Claude cevabını (JSON) buraya yapıştır..."></textarea>' +
      '<button type="button" class="lx-btn lx-btn-primary" onclick="lxApplyAiLessonJson()">📥 Cevaptan dersi oluştur ve aç</button>' +
      '</details>';
    fields.append(aiCard);

    // Activate remembered or default tab
    window.lxAddRefresh();
  };

  function wrapDrawForAdd() {
    if (typeof window.draw !== 'function' || window.draw.__lxAddWrapped) return;
    const orig = window.draw;
    window.draw = function () {
      const r = orig.apply(this, arguments);
      if (typeof tab !== 'undefined' && tab === 'add') {
        try { window.lxEnhanceAdd(); } catch (_) {}
      }
      return r;
    };
    window.draw.__lxAddWrapped = true;
    if (typeof tab !== 'undefined' && tab === 'add') {
      try { window.lxEnhanceAdd(); } catch (_) {}
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wrapDrawForAdd);
  } else {
    wrapDrawForAdd();
  }
})();

// v639: Bilinen sayısına dokununca sözlük yalnız bilinen kelimelerle açılır
// v1216 (K36): süzgeç geçicidir. Eskiden D.df'e kalıcı yazılıyordu: sözlük sonraki her açılışta yalnız bilinenleri, yeni kullanıcıda bomboş liste gösteriyordu.
function lxOpenKnown(){window._dfT={...(D.df||{}),lv:'k',img:'all',kind:'all',flag:'all',chk:'all',cat:'all',src:'all',sort:(D.df||{}).sort||'pos'};go('dict')}
function lxOpenNew(){window._dfT={...(D.df||{}),lv:'all',img:'all',kind:'all',flag:'all',chk:'all',cat:'all',src:'all',sort:'new'};go('dict')}
