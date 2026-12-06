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
    if (h < 12) return 'Günaydın, Hanifi!';
    if (h < 18) return 'İyi günler, Hanifi!';
    return 'İyi akşamlar, Hanifi!';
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
      <div class="lx-anki-front"><div class="lx-anki-thumb">${w.img ? `<span>${lxEsc(w.word.slice(0,1).toUpperCase())}</span><img data-img="${lxEsc(w.img)}" alt="">` : lxEsc(w.word.slice(0,1).toUpperCase())}</div><h2>${lxEsc(w.word)}</h2><button type="button" class="lx-anki-sound" onclick="lxSpeakDailyWord()" aria-label="Kelimeyi seslendir">🔊</button></div>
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
    if (!['en', 'de'].includes(l) || typeof D === 'undefined') return;
    D.lang = l;
    if (typeof save === 'function') save();
    if (typeof draw === 'function') draw();
  };

  window.lxSpeakDailyWord = function lxSpeakDailyWord() {
    const w = window.__lxWotd;
    if (w) lxSpeak(w.word, w.lang);
  };

  function lxPickDailyWord(l, dk) {
    const wordsObj = (typeof D !== 'undefined' && D.words) || {};
    const prefix = l + ':';
    const entries = Object.entries(wordsObj).filter(([k, w]) => k.startsWith(prefix) && w && w.s !== 3);
    if (!entries.length) {
      return l === 'de'
        ? { key: null, word: 'Fernweh', mean: 'uzaklara özlem duyma', img: '' }
        : { key: null, word: 'serendipity', mean: 'beklenmedik güzel keşif', img: '' };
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
    const goals = l === 'de' ? [690, 2070, 8280, 16560, 28635, 41745] : [500, 1500, 6000, 12000, 20750, 30250];
    const names = [['Beginner 1','Başlangıç 1'],['Beginner 2','Başlangıç 2'],['Intermediate 1','Orta 1'],['Intermediate 2','Orta 2'],['Advanced 1','İleri 1'],['Advanced 2','İleri 2']];
    let index = 0;
    while (index < goals.length - 1 && n >= goals[index]) index++;
    const min = index === 0 ? 0 : goals[index - 1], next = goals[index] || null;
    return { en:names[index][0], tr:names[index][1], min, next, progress:next ? Math.min(100,Math.round(100*(n-min)/(next-min))) : 100 };
  }

  window.lxRenderHome = function lxRenderHome() {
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

    const enCount = Object.keys(D.words || {}).filter((x) => x.startsWith('en:')).length;
    const deCount = Object.keys(D.words || {}).filter((x) => x.startsWith('de:')).length;
    const activeLangCount = l === 'de' ? deCount : enCount;
    const knownCount = Object.entries(D.words || {}).filter(([key, word]) => key.startsWith(l + ':') && word.s == 2).length;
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
                  <summary class="lx-lang-current" aria-label="Dil seçimi: ${l === 'de' ? 'Almanca' : 'İngilizce'}, ${activeLangCount} kelime">
                    <span aria-hidden="true">${l === 'de' ? '🇩🇪' : '🇬🇧'}</span><b>${l === 'de' ? 'DE' : 'EN'}</b><span class="lx-lang-count">${activeLangCount.toLocaleString('tr')} kelime</span><span class="lx-lang-caret" aria-hidden="true">⌄</span>
                  </summary>
                  <div class="lx-language-menu" role="group" aria-label="Dil seç">
                    <button type="button" class="${l === 'en' ? 'selected' : ''}" aria-pressed="${l === 'en'}" onclick="lxSetLanguage('en')"><span>🇬🇧 İngilizce</span><b>${enCount.toLocaleString('tr')} kelime</b></button>
                    <button type="button" class="${l === 'de' ? 'selected' : ''}" aria-pressed="${l === 'de'}" onclick="lxSetLanguage('de')"><span>🇩🇪 Almanca</span><b>${deCount.toLocaleString('tr')} kelime</b></button>
                  </div>
                </details>
                <button type="button" class="lx-icon-btn" aria-label="Görünüm temasını değiştir" title="Görünüm" onclick="if(typeof cycleTheme==='function')cycleTheme()">🌓</button>
                <button type="button" class="lx-icon-btn" aria-label="Ayarlar" onclick="go('settings')">⚙️</button>
              </div>
            </div>
          </div>
        </div>

        <div class="lx-hero">
          <svg class="lx-hero-scenery" viewBox="0 0 360 150" preserveAspectRatio="none" aria-hidden="true">
            <path d="M165 150 L232 68 L285 118 L322 80 L360 124 L360 150 Z" fill="#0f8b8d" opacity="0.16"/>
            <path d="M210 150 L278 88 L335 135 L360 112 L360 150 Z" fill="#0b1f3a" opacity="0.18"/>
          </svg>
          <div class="lx-hero-head"><span>Bugünkü öğrenmen</span><button type="button" class="lx-level-chip" onclick="go('dict')" aria-label="LingQ level ${level.en} (${level.tr}), ${knownCount.toLocaleString('tr')} known words"><span class="lx-level-medal" aria-hidden="true"><svg viewBox="0 0 44 48"><path d="M9 2h10l5 17-8 4L7 9z" fill="#35a6a0"/><path d="M25 2h10l-1 7-9 14-8-4z" fill="#e26a58"/><path d="M12 2h6l4 13-5 3z" fill="#67d1c7"/><path d="M27 2h6l-8 16-5-3z" fill="#f29a7f"/><circle cx="22" cy="28" r="15" fill="#d9a633" stroke="#f5d985" stroke-width="2"/><circle cx="22" cy="28" r="11" fill="#f0bf4f"/><path d="m22 19 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="#fff4c2"/></svg></span><span class="lx-level-copy"><small>LingQ kelime seviyesi</small><b>${level.en}</b><em>${level.tr} · ${knownCount.toLocaleString('tr')}${level.next ? ' / ' + level.next.toLocaleString('tr') : ''}</em><i><span style="width:${level.progress}%"></span></i></span></button></div>
          <div class="lx-hero-body">
            <div class="lx-ring-wrap">
              <svg viewBox="0 0 84 84" aria-hidden="true">
                <circle class="lx-ring-track" cx="42" cy="42" r="${r}"></circle>
                <circle class="lx-ring-fill" cx="42" cy="42" r="${r}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"></circle>
              </svg>
              <div class="lx-ring-val">%${pct}</div>
            </div>
            <div class="lx-hero-info">
              <div class="lx-hero-count">${cn} / ${g} coin</div>
              <div class="lx-hero-meta">${pct >= 100 ? 'Günlük hedef tamamlandı!' : `${Math.max(0, g - cn)} coin kaldı`}</div>
              <button type="button" class="lx-cta" onclick="${due > 0 ? "go('rev')" : "go('dict')"}">▶ Öğrenmeye devam et</button>
            </div>
          </div>
        <div class="lx-hero-stats" role="group" aria-label="Günlük öğrenme özeti">
          <button type="button" class="lx-hero-stat" onclick="go('stats')" aria-label="${st} günlük seri"><span>🔥</span><small>Seri</small><b>${st}</b></button>
          <button type="button" class="lx-hero-stat" onclick="go('rev')" aria-label="Tekrar edilecek ${due} kelime"><span>🔁</span><small>Tekrar</small><b>${due}</b></button>
          <button type="button" class="lx-hero-stat" onclick="go('dict')" aria-label="${newToday} yeni kelime"><span>⭐</span><small>Yeni</small><b>${newToday}</b></button>
          <button type="button" class="lx-hero-stat" onclick="go('dict')" aria-label="${knownCount} bilinen kelime"><span>✓</span><small>Bilinen</small><b>${knownCount.toLocaleString('tr')}</b></button>
        </div>
        </div>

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
          <button type="button" class="lx-tts-btn" aria-label="Kelimeyi seslendir" onclick="lxSpeakDailyWord()">🔊</button>
        </div>`}

      </section>`;
  };

  // Non-invasive hook: prepend Lexora Home dashboard at the top of libScreen(v)
  function wrapLibScreen() {
    if (typeof window.libScreen !== 'function' || window.libScreen.__lxWrapped) return;
    const orig = window.libScreen;
    window.libScreen = function (v) {
      orig(v);
      if (v && !v.querySelector('.lx-dash')) {
        v.insertAdjacentHTML('afterbegin', window.lxRenderHome());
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
