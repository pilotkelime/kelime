/* v231: "Oluştur" paneli (alt menüdeki + düğmesi) */
(function () {
  function row(ic, title, sub, act) {
    return '<button type="button" class="lx-crow" onclick="' + act + '"><span class="lx-crow-ico">' + lxIcon(ic) + '</span>' +
      '<span class="lx-crow-tx"><b>' + title + '</b><small>' + sub + '</small></span>' + lxIcon('chevron', 'lx-crow-go') + '</button>';
  }
  function addState(open) {
    const b = document.querySelector('#nav .nv-add');
    if (!b) return;
    if (open) b.classList.add('open'); else b.classList.remove('open');
    const label = open ? 'Kapat' : 'Ekle';
    b.setAttribute?.('aria-expanded', String(open));
    b.setAttribute?.('aria-label', label);
    b.title = label;
    const caption = b.querySelector?.('small');
    if (caption) caption.textContent = label;
  }
  window.lxCloseCreate = function () {
    const e = document.getElementById('lxCreate');
    if (e) e.remove();
    addState(false);
  };
  window.lxOpenCreate = function () {
    if (document.getElementById('lxCreate')) { lxCloseCreate(); return; }
    const d = document.createElement('div');
    d.id = 'lxCreate';
    d.className = 'lx-create';
    d.innerHTML = '<div class="lx-cbg" onclick="lxCloseCreate()"></div><div class="lx-cpanel" role="dialog" style="box-sizing:border-box;max-height:calc(100% - 104px - env(safe-area-inset-bottom));overflow-y:auto"></div>';
    const panel = d.querySelector('.lx-cpanel');
    function show(imports) {
      const title = imports ? 'Kelime ve deste içe aktar' : 'Ekle';
      panel.setAttribute('aria-label', title);
      panel.innerHTML = '<i class="lx-grab" aria-hidden="true"></i><h3>' +
        (imports ? '<button type="button" class="ic" id="lxImportBack" aria-label="Ekle menüsüne dön" style="min-width:44px;min-height:44px">←</button> ' : '') +
        title + '<button type="button" class="lx-add-close" aria-label="Kapat">×</button></h3>'  + (imports ?
        row('cards', 'Anki destesi (.apkg)', 'Cihazdan veya Google Drive’dan seç.', "lxCloseCreate();lxDataImport('anki')") +
        row('table', 'Kelime dosyası (CSV, TSV, TXT)', 'LingQ ya da başka uygulamadan dışa aktarılan dosya.', "lxCloseCreate();lxDataImport('lingq')") +
        row('clipboard', 'Kelime listesi', 'Dosya seç veya metin yapıştır.', "lxCloseCreate();lxDataImport('list')") :
      /* v1066 (M15, Pilot 27.12): metin yapıştırmak tek dokunuşla açılır */
      '<h4>Ders oluştur</h4>' +
      row('clipboard', 'Metin yapıştır', 'Panodan veya klavyeden.', "lxGoAdd('paste')") +
      row('download', 'Ders içe aktar', 'Web, dosya veya YouTube.', "lxGoAdd(null)") +
      row('sparkles', 'Yapay zekâ ile ders üret', 'Konu ve seviye seç.', "lxGoAdd('ai')") +
      /* v1029 (M15, Pilot 26.12: "artık LingQ'dan getirme yok, kütüphane var"): LingQ'dan ders getir satırı kalktı; yerine kütüphane ve güncel yazılar */
      '<h4>Hazır içerik</h4>' +
      row('books', 'Kütüphaneden ders ekle', 'Kurs, kitap veya podcast.', "lxCloseCreate();go('depo')") +
      row('newspaper', 'Güncel yazı ve video ekle', 'Haberler ve YouTube.', "lxCloseCreate();tab='lib';libSet('feed')") +
      '<h4>Kelimeler ve desteler</h4>' +
      row('cards', 'Kelime ve deste içe aktar', 'Anki, CSV veya metin.', ''));
      panel.scrollTop = 0;
      const toggle = panel.querySelector(imports ? '#lxImportBack' : '.lx-crow:last-child');
      panel.querySelector('.lx-add-close').onclick = lxCloseCreate;
      toggle.onclick = () => {
        show(!imports);
        panel.querySelector(imports ? '.lx-crow:last-child' : '#lxImportBack').focus();
      };
    }
    show(false);
    document.body.appendChild(d);
    addState(true);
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
