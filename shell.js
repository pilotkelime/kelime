/* v231: "Oluştur" paneli (alt menüdeki + düğmesi) */
(function () {
  function row(ic, title, sub, act) {
    return '<button type="button" class="lx-crow" onclick="' + act + '"><span class="lx-crow-ico">' + lxIcon(ic) + '</span>' +
      '<span class="lx-crow-tx"><b>' + title + '</b><small>' + sub + '</small></span>' + lxIcon('chevron', 'lx-crow-go') + '</button>';
  }
  window.lxCloseCreate = function () {
    const e = document.getElementById('lxCreate');
    if (e) e.remove();
    const b = document.querySelector('#nav .nv-add');
    if (b) b.classList.remove('open');
  };
  window.lxOpenCreate = function () {
    if (document.getElementById('lxCreate')) { lxCloseCreate(); return; }
    const d = document.createElement('div');
    d.id = 'lxCreate';
    d.className = 'lx-create';
    d.innerHTML = '<div class="lx-cbg" onclick="lxCloseCreate()"></div><div class="lx-cpanel" role="dialog" aria-label="Oluştur">' +
      '<i class="lx-grab" aria-hidden="true"></i><h3>Oluştur</h3>' +
      row('download', 'Ders içe aktar', 'Metin, web bağlantısı, dosya veya YouTube ile ders ekle.', "lxGoAdd(null)") +
      row('sparkles', 'Yapay zekâ ile ders üret', 'Konu ve seviye seç; Türkçe çevirili ders hazırlansın.', "lxGoAdd('ai')") +
      row('headphones', "LingQ'dan ders getir", 'Kurslar sesleri, cümle zamanları ve seviyeleriyle gelir.', "lxCloseCreate();go('lqimp')") +
      row('cards', 'Anki / LingQ kelime içe aktar', 'Deste (.apkg), LingQ (.csv) veya kelime listesi.', "lxGoAdd('anki')") +
      row('cloud', 'Yedek ve eşitleme', 'Verilerini indir veya Drive ile eşitle.', "lxCloseCreate();go('bak')") +
      '</div>';
    document.body.appendChild(d);
    const b = document.querySelector('#nav .nv-add');
    if (b) b.classList.add('open');
  };
  window.lxGoAdd = function (src) {
    lxCloseCreate();
    window._lxAddSrc = src || null;
    go('add');
    if (src && typeof window.lxOpenAddSrc === 'function') setTimeout(() => window.lxOpenAddSrc(src), 0);
  };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lxCloseCreate(); });
})();

/* v235: Çalış ilk açılışta mod 'read'->'fc' düzeltilince kart düzeni (study-card-mode) geç kalıyordu */
(function () {
  function wrap() {
    if (typeof window.draw !== 'function' || window.draw.__lxStudy) return;
    const o = window.draw;
    window.draw = function () {
      const r = o.apply(this, arguments);
      try {
        document.body.classList.toggle('study-card-mode', tab === 'study' && mode === 'fc');
        document.body.classList.toggle('study-match-mode', tab === 'study' && mode === 'match');
        document.body.classList.toggle('match-full', tab === 'study' && mode === 'match' && !!(q && q.match && q.phase === 'run') && !!so().mfull);
      } catch (_) {}
      return r;
    };
    window.draw.__lxStudy = 1;
  }
  if (document.readyState === 'complete') wrap(); else addEventListener('load', wrap);
})();
