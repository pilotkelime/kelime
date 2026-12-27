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
    d.innerHTML = '<div class="lx-cbg" onclick="lxCloseCreate()"></div><div class="lx-cpanel" role="dialog" style="box-sizing:border-box;max-height:calc(100% - 104px - env(safe-area-inset-bottom));overflow-y:auto"></div>';
    const panel = d.querySelector('.lx-cpanel');
    function show(imports) {
      const title = imports ? 'Kelime ve deste içe aktar' : 'Ekle';
      panel.setAttribute('aria-label', title);
      panel.innerHTML = '<i class="lx-grab" aria-hidden="true"></i><h3>' +
        (imports ? '<button type="button" class="ic" id="lxImportBack" aria-label="Ekle menüsüne dön" style="min-width:44px;min-height:44px">←</button> ' : '') +
        title + '</h3>' + (imports ?
        row('cards', 'Anki destesi (.apkg)', 'Cihazdan veya Google Drive’dan seç.', "lxCloseCreate();lxDataImport('anki')") +
        row('table', 'Kelime dosyası (CSV, TSV, TXT)', 'LingQ ya da başka uygulamadan dışa aktarılan dosya.', "lxCloseCreate();lxDataImport('lingq')") +
        row('clipboard', 'Kelime listesi', 'Dosya seç veya metin yapıştır.', "lxCloseCreate();lxDataImport('list')") :
      /* v1066 (M15, Pilot 27.12): metin yapıştırmak tek dokunuşla açılır */
      row('clipboard', 'Metin yapıştır', 'Kopyaladığın metni yapıştır ya da kendin yaz.', "lxGoAdd('paste')") +
      row('download', 'Ders içe aktar', 'Web bağlantısı, dosya veya YouTube ile ders ekle.', "lxGoAdd(null)") +
      row('sparkles', 'Yapay zekâ ile ders üret', 'Konu ve seviye seç; Türkçe çevirili ders hazırlansın.', "lxGoAdd('ai')") +
      /* v1029 (M15, Pilot 26.12: "artık LingQ'dan getirme yok, kütüphane var"): LingQ'dan ders getir satırı kalktı; yerine kütüphane ve güncel yazılar */
      row('books', 'Kütüphaneden ders ekle', 'Hazır kurs ve kitaplar; sesli, seviyelerine göre.', "lxCloseCreate();go('depo')") +
      row('newspaper', 'Güncel yazı ve video ekle', 'Bilim, teknoloji ve haber yazıları; YouTube videoları.', "lxCloseCreate();tab='lib';libSet('feed')") +
      row('cards', 'Kelime ve deste içe aktar', 'Anki destesi ya da kelime listesi.', ''));
      panel.scrollTop = 0;
      const toggle = panel.querySelector(imports ? '#lxImportBack' : '.lx-crow:last-child');
      toggle.onclick = () => {
        show(!imports);
        panel.querySelector(imports ? '.lx-crow:last-child' : '#lxImportBack').focus();
      };
    }
    show(false);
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
