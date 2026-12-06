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
    if (w) lxOpenWord(w.key, w.word, w.lang);
    else if (typeof go === 'function') go('dict');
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
    const wotd = lxPickDailyWord(l, dk);
    window.__lxWotd = { key: wotd.key, word: wotd.word, lang: l };

    const r = 34;
    const circ = +(2 * Math.PI * r).toFixed(2);
    const offset = +(circ * (1 - pct / 100)).toFixed(2);

    const enCount = Object.keys(D.words || {}).filter((x) => x.startsWith('en:')).length;
    const deCount = Object.keys(D.words || {}).filter((x) => x.startsWith('de:')).length;

    return `
      <section class="lx-dash" aria-label="Lexora özet">
        <div class="lx-topbar">
          <div class="lx-brand-left">
            <div class="lx-avatar">
              <img src="lexora-192-v3.png" alt="Lexora" width="44" height="44">
            </div>
            <div class="lx-greet-wrap">
              <div class="lx-greet">${lxEsc(lxGreeting())}</div>
              <div class="lx-sub">Lexora · Öğren. Hatırla. Ustalaş.</div>
            </div>
          </div>
          <div class="lx-top-actions">
            <button type="button" class="lx-icon-btn" aria-label="Tema değiştir" onclick="if(typeof cycleTheme==='function')cycleTheme()">🌓</button>
            <button type="button" class="lx-icon-btn" aria-label="Ayarlar" onclick="go('settings')">⚙️</button>
          </div>
        </div>

        <div class="lx-hero">
          <svg class="lx-hero-scenery" viewBox="0 0 360 150" preserveAspectRatio="none" aria-hidden="true">
            <circle cx="305" cy="36" r="22" fill="#e5b04b" opacity="0.32"/>
            <path d="M165 150 L232 68 L285 118 L322 80 L360 124 L360 150 Z" fill="#0f8b8d" opacity="0.16"/>
            <path d="M210 150 L278 88 L335 135 L360 112 L360 150 Z" fill="#0b1f3a" opacity="0.18"/>
          </svg>
          <div class="lx-hero-head">Bugünkü öğrenmen</div>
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
        </div>

        <button type="button" class="lx-streak" onclick="go('stats')">
          <span class="lx-streak-left"><span>🔥</span><span>${st} günlük seri</span></span>
          <span class="lx-chev">›</span>
        </button>

        <div class="lx-kpis">
          <button type="button" class="lx-kpi" onclick="go('rev')">
            <span class="lx-kpi-label">📆 Tekrar edilecek</span>
            <span class="lx-kpi-num">${due}</span>
          </button>
          <button type="button" class="lx-kpi" onclick="go('dict')">
            <span class="lx-kpi-label">⭐ Yeni kelimeler</span>
            <span class="lx-kpi-num">${newToday}</span>
          </button>
        </div>

        <div class="lx-sec-head">
          <span class="lx-sec-title">Dillerin</span>
          <button type="button" class="lx-sec-link" onclick="go('stats')">İstatistikler ›</button>
        </div>
        <div class="lx-lang-list">
          <button type="button" class="lx-lang-row ${l === 'en' ? 'active' : ''}" onclick="D.lang='en';save();draw()">
            <span class="lx-lang-left"><span>🇬🇧</span><span>İngilizce</span></span>
            <span class="lx-lang-badge">${enCount} kelime ›</span>
          </button>
          <button type="button" class="lx-lang-row ${l === 'de' ? 'active' : ''}" onclick="D.lang='de';save();draw()">
            <span class="lx-lang-left"><span>🇩🇪</span><span>Almanca</span></span>
            <span class="lx-lang-badge">${deCount} kelime ›</span>
          </button>
        </div>

        <div class="lx-wotd">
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
        </div>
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
