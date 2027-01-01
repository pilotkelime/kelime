/* Lexora ortak ikon seti: bütün eylemler için tek tip çizgi ikonlar (v307) */
(function () {
  const P = {
    dictionary: '<path d="M12 6.4C10 4.8 7 4.2 2.9 4.4v13.8c4.1-.2 7.1.4 9.1 2 2-1.6 5-2.2 9.1-2V4.4C17 4.2 14 4.8 12 6.4Zm0 0v13.8"/><path d="m5.3 14 2.2-5.6L9.7 14M6.1 12.2h2.8M14.7 9.3h3.8M14.7 12.2h3.8M14.7 15.1h2.4"/>',
    review: '<path d="M3 10a9 9 0 1 1 2 8M3 4.8V10h5.2"/><path d="m8.8 12.8 2.2 2.1 4.7-5"/>',
    appearance: '<rect x="3" y="3.5" width="18" height="17" rx="3"/><path d="M3 9h18M9 9v11.5M13 13h4m-4 3.5h2"/>',
    tools: '<path d="M14.2 4.1a5.5 5.5 0 0 0-2.1 6L3.7 18.5a2 2 0 0 0 2.8 2.8l8.4-8.4a5.5 5.5 0 0 0 6.8-6.7l-3.8 3.3-3.3-3.3L18 2.9a5.5 5.5 0 0 0-3.8 1.2Z"/>',
    sort: '<path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4"/>',
    speaker: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    cards: '<rect x="3.5" y="6" width="12" height="14" rx="2.2"/><path d="M8 6V4.8A1.8 1.8 0 0 1 9.8 3h8.4A2.3 2.3 0 0 1 20.5 5.3v10A1.8 1.8 0 0 1 18.7 17H15.5"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.2" cy="18" r="2.8"/><circle cx="17.2" cy="16" r="2.8"/>',
    move: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M8.5 13.2h6.5"/><path d="m12.5 10.5 2.7 2.7-2.7 2.7"/>',
    checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16 9.5"/>',
    broom: '<path d="M19.5 4.5 13 11"/><path d="M9.5 9.5 14.5 14.5c-1 3-3.5 5-7 5.5L4 16.5c.5-3.5 2.5-6 5.5-7Z"/><path d="m7 20 1.5-3"/>',
    select: '<path d="M4 6.5 5.5 8 8.5 5"/><path d="M4 16.5 5.5 18l3-3"/><path d="M12 6.5h8"/><path d="M12 16.5h8"/>',
    hand: '<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V6a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1-6 6c-2.5 0-4-1-5.2-3L4 14a1.6 1.6 0 0 1 2.6-1.8L8 14"/>',
    level: '<path d="M5 19v-4"/><path d="M12 19v-9"/><path d="M19 19V5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
    upload: '<path d="M12 16V4.5"/><path d="m7.5 9 4.5-4.5L16.5 9"/><path d="M4.5 16v2.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V16"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    videooff: '<path d="M10.5 5.5H13.500a2.500 2.500 0 0 1 2.500 2.500v3.200l5-3.700v9"/><path d="M16 16a2.500 2.500 0 0 1-2.500 2.500h-8A2.500 2.500 0 0 1 3 16V8a2.500 2.500 0 0 1 2.200-2.480"/><path d="M3 3l18 18"/>',
    video: '<rect x="3" y="5.5" width="13" height="13" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3"/>',
    play: '<path d="M8 5.5v13l11-6.5-11-6.5Z"/>',
    previous: '<path d="M6 5v14M18 6l-9 6 9 6V6Z"/>',
    next: '<path d="M18 5v14M6 6l9 6-9 6V6Z"/>',
    up: '<path d="m5 15 7-7 7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    undo: '<path d="M9 7 4 12l5 5M5 12h8a6 6 0 0 1 6 6"/>',
    more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
    translate: '<path d="M3 5h12M9 2v3c0 5-2 8-5 10m2-7c2 3 4 5 8 7M14 21l5-11 4 11m-7-4h6"/>',
    fullscreen: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
    swipe: '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6H5V6h6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7M10 11v6M14 11v6"/>',
    tag: '<path d="M20 13 13 20 4 11V4h7l9 9Z"/><circle cx="8" cy="8" r="1"/>',
    eyeoff: '<path d="M3 3l18 18M10.5 5.2A10.7 10.7 0 0 1 21 12a12 12 0 0 1-2.1 3.1M6.2 6.2A12.5 12.5 0 0 0 3 12a10.8 10.8 0 0 0 9 6 9.7 9.7 0 0 0 3.2-.5M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    text: '<path d="M5 6h14M5 11h14M5 16h9"/>',
    /* v848: kütüphane = raftaki kitaplar, sözlük = açık sözlük (A harfi + satırlar); ikisi de ortalı */books: '<rect x="3.2" y="4" width="4.8" height="13.8" rx="1.3"/><rect x="8" y="6.4" width="4.8" height="11.4" rx="1.3"/><path d="m14.3 6.9 2.5-.7a1.3 1.3 0 0 1 1.6.9l2.5 9.2a1.3 1.3 0 0 1-.9 1.6l-1.6.4a1.3 1.3 0 0 1-1.6-.9l-2.7-9a1.3 1.3 0 0 1 .2-1.5Z"/><path d="M3.2 7.4H8M8 9.8h4.8M2.8 20.8h18.4"/>',
    table: '<rect x="3.5" y="5" width="17" height="14" rx="2.2"/><path d="M3.5 10h17M9.5 5v14"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.5 3.6 5.4 3.6 8.5s-1 6-3.6 8.5c-2.6-2.5-3.6-5.4-3.6-8.5s1-6 3.6-8.5Z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    download: '<path d="M12 4v11m-4-4 4 4 4-4M5 19h14"/>',
    clipboard: '<rect x="5.5" y="4.5" width="13" height="16" rx="2.2"/><path d="M9 4.5h6v2.5H9zM9 12h6M9 16h4"/>',
    sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3ZM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
    chat: '<path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
    scroll: '<path d="M7 4h11v13a3 3 0 0 1-3 3H6a3 3 0 0 0 3-3V4ZM7 4a2.5 2.5 0 0 0-2.5 2.5V8H7M11 9h4M11 13h4"/>',
    bookopen: '<path d="M12 6Q7.5 3 2 5v14q5.5-2 10 1 4.5-3 10-1V5Q16.5 3 12 6v14M5.5 9l3 .5m7 0 3-.5"/>',
    folder: '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7Z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    home: '<path d="M2.8 10.4 10.5 4a2.4 2.4 0 0 1 3 0l7.7 6.4v8a2.4 2.4 0 0 1-2.4 2.4h-4v-6.2H9.2v6.2h-4a2.4 2.4 0 0 1-2.4-2.4Z"/>',
    plus: '<path d="M12 3.5v17M3.5 12h17"/>',
    minus: '<path d="M3.5 12h17"/>',
    split: '<path d="M4 12h6M10 12l5-6h5M10 12l5 6h5"/><path d="m17.5 3.5 2.5 2.5-2.5 2.5M17.5 15.5 20 18l-2.5 2.5"/>',
    merge: '<path d="M4 6h5l5 6h6M4 18h5l5-6"/><path d="m17.5 9.5 2.5 2.5-2.5 2.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    goto: '<path d="M4 12h15.500M13 5.500l6.500 6.500-6.500 6.500"/>',
    back: '<path d="M15 5 8 12l7 7"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    cloud: '<path d="M7 17H5.5a4.5 4.5 0 0 1-.3-9A7 7 0 0 1 18.5 7a5 5 0 0 1 .5 10h-2M12 20v-9m-3 3 3-3 3 3"/>',
    ban: '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
    edit: '<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17v3ZM14 7l3 3"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    filter: '<path d="M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/>',
    gear: '<path d="M12 2.8l1.5 2.5 2.9-.7.9 2.8 2.8.9-.7 2.9L21.2 12l-2.5 1.5.7 2.9-2.8.9-.9 2.8-2.9-.7L12 21.2l-1.5-2.5-2.9.7-.9-2.8-2.8-.9.7-2.9L2.8 12l2.5-1.5-.7-2.9 2.8-.9.9-2.8 2.9.7Z"/><circle cx="12" cy="12" r="3.1"/>',
    repeat: '<path d="M20.5 9a9 9 0 0 0-15-3L3 8.5m0-5v5h5M3.5 15a9 9 0 0 0 15 3l2.5-2.5m0 5v-5h-5"/>',
    back5: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 3.5v4h4"/><text x="12" y="15.6" text-anchor="middle" font-size="8.5" font-weight="700" stroke="none" fill="currentColor" font-family="system-ui,sans-serif">5</text>',
    fwd5: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M20 3.5v4h-4"/><text x="12" y="15.6" text-anchor="middle" font-size="8.5" font-weight="700" stroke="none" fill="currentColor" font-family="system-ui,sans-serif">5</text>',
    grip: '<circle cx="9" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
    speed: '<path d="M4.5 17a8.5 8.5 0 1 1 15 0"/><path d="M12 13.5l4-4.5"/><circle cx="12" cy="14" r="1.2" fill="currentColor" stroke="none"/>',
    repeat1: '<path d="M17 2.5 20.5 6 17 9.5"/><path d="M3.5 11.5V10A4 4 0 0 1 7.5 6h13"/><path d="M7 21.5 3.5 18 7 14.5"/><path d="M20.5 12.5V14a4 4 0 0 1-4 4h-13"/><path d="M11 10.5h1.5v4.5"/>',
    loop: '<path d="M17 2.5 20.5 6 17 9.5"/><path d="M3.5 11.5V10A4 4 0 0 1 7.5 6h13"/><path d="M7 21.5 3.5 18 7 14.5"/><path d="M20.5 12.5V14a4 4 0 0 1-4 4h-13"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="7" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.6"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.4-1.2-1.6-1.2-2.8 0-.9.7-1.4 1.6-1.4H17a3.5 3.5 0 0 0 3.5-3.5C20.5 6.6 16.7 3.5 12 3.5Z"/><circle cx="7.8" cy="11" r=".9"/><circle cx="10.5" cy="7.5" r=".9"/><circle cx="15" cy="7.8" r=".9"/>',
    flame: '<path d="M13.2 3.5c.7 3-1.4 4.2-1.4 6.3 0 1.2.7 2 1.7 2.6-.2-2.2 1.2-3.7 2.6-4.8 1.7 2 3 4.1 3 6.7a7.1 7.1 0 0 1-14.2 0c0-3.8 2.3-6.9 5.7-9.4-.2 2.2.2 3.8 1.2 4.8.2-2.3 1.7-3.8 1.4-6.2Z"/>',
    star: '<path d="m12 3.5 2.7 5.4 6 .9-4.3 4.2 1 6-5.4-2.9L6.6 20l1-6-4.3-4.2 6-.9L12 3.5Z"/>',
    chart: '<path d="M5 19V9m7 10V5m7 14v-7"/><path d="M3.5 20.5h17"/>',
    newspaper: '<rect x="3.5" y="5" width="17" height="14" rx="2.2"/><path d="M7 9h4v4H7zM14 9h3.5M14 12h3.5M7 16h10.5"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    // v985: emoji yerine aynı çizgi ailesinden iğne ve ampul
    /* v1001 (Pilot 26.12: "sembolleri sabitleyeceğiz, bu pin işareti gayet güzel"): 'bu cümlede' işareti HER YERDE aynı kırmızı toplu iğne (hızlı bakıştaki 📍 görünümü); renkleri sabittir, temaya göre değişmez. */
    pin: '<path d="M12 13V21" fill="none" stroke="#7b8794" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="8" r="5.7" fill="#e53935" stroke="#b3261e" stroke-width="1"/><circle cx="10" cy="6" r="1.6" fill="#fff" fill-opacity=".6" stroke="none"/>',
    // v990 (Pilot 26.12): 'bu cümlede' ve Cümlelerim simgesi iğne değil, içinde iki satır yazı olan konuşma balonu (iğne harita/konum düşündürüyordu)
    sentence: '<path d="M6 4.5h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6.5L7 20v-3.5H6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z"/><path d="M7.5 9h9M7.5 12.5h5.5"/>',
    // v1245 (L22): çalışma modlarının simgeleri (emoji yerine, M13)
    cap: '<path d="M12 5 2.500 9.500 12 14l9.500-4.500L12 5Z"/><path d="M6.500 11.500v4.300c1.500 1.600 3.400 2.400 5.500 2.400s4-.8 5.500-2.400v-4.300"/><path d="M21.500 9.500v5"/>',
    blank: '<path d="M2.500 12h3.500M18 12h3.500"/><rect x="8" y="7.500" width="8" height="9" rx="1.800" stroke-dasharray="2.600 2.400"/>',
    blocks: '<rect x="3" y="13.500" width="8" height="6" rx="1.400"/><rect x="13" y="13.500" width="8" height="6" rx="1.400"/><rect x="8" y="5" width="8" height="6" rx="1.400"/>',
    puzzle: '<path d="M4.500 8.500h4a2.300 2.300 0 1 1 4.500 0h4v4a2.300 2.300 0 1 1 0 4.500v3.500H4.500v-4a2.300 2.300 0 1 0 0-4.500v-3.500Z"/>',
    bolt: '<path d="M13.500 2.800 5 13.500h6l-.8 7.700L19 10.500h-6l.5-7.700Z"/>',
    dumbbell: '<path d="M8.500 12h7"/><rect x="5" y="6.500" width="3.500" height="11" rx="1.400"/><rect x="15.500" y="6.500" width="3.500" height="11" rx="1.400"/><path d="M2.500 9.800v4.400M21.500 9.800v4.400"/>',
    bulb: '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.7 10.7c.8.6 1.2 1.4 1.2 2.3h5c0-.9.4-1.7 1.2-2.3A6 6 0 0 0 12 3Z"/>'
  };
  // v826: resim hatası kırmızı, metin hatası sarı bayrak (kare emoji yerine gerçek bayrak)
  Object.assign(P, {
    flagRed: '<path d="M5.5 21V3.6" style="stroke:var(--fl-pole,#5b6472);stroke-width:2.2"/><path d="M5.5 4.2c3-1.7 5.4-1 7.6 0s4 1.3 6.4.2v9.4c-2.4 1.1-4.2.8-6.4-.2s-4.6-1.7-7.6 0Z" style="fill:#e5383b;stroke:#a81e22;stroke-width:1.3"/>',
    flagYellow: '<path d="M5.5 21V3.6" style="stroke:var(--fl-pole,#5b6472);stroke-width:2.2"/><path d="M5.5 4.2c3-1.7 5.4-1 7.6 0s4 1.3 6.4.2v9.4c-2.4 1.1-4.2.8-6.4-.2s-4.6-1.7-7.6 0Z" style="fill:#f7c600;stroke:#a87f00;stroke-width:1.3"/>',
    flagOff: '<path d="M5.5 21V3.6" style="stroke:var(--fl-pole,#5b6472);stroke-width:2.2"/><path d="M5.5 4.2c3-1.7 5.4-1 7.6 0s4 1.3 6.4.2v9.4c-2.4 1.1-4.2.8-6.4-.2s-4.6-1.7-7.6 0Z" style="fill:none;stroke:currentColor;stroke-width:1.3"/>'
  });
  // Keep all entry points for an action on the same drawing.
  Object.assign(P,{navHome:P.home,navBooks:P.books,navAdd:P.plus,navDict:P.dictionary,navReview:P.review});
  const MAP = {
    '🔊': 'speaker', '🔈': 'speaker', '🔉': 'speaker', '🃏': 'cards', '🎬': 'video', '▶': 'play', '⏮': 'previous', '⏭': 'next', '◀': 'back', '📄': 'file', '📝': 'text',
    '📚': 'books', '🟡': 'table', '🌐': 'globe', '📥': 'download', '📋': 'clipboard', '✨': 'sparkles', '💬': 'chat',
    '🗨': 'chat', '🗣': 'mic', '🎙': 'mic', '📜': 'scroll', '📖': 'bookopen', '🗂': 'folder', '📁': 'folder', '⏱': 'clock', '🎨': 'palette', '⚙': 'gear', '💾': 'cloud', '🔁': 'repeat', '↶': 'undo', '↺': 'repeat', '🤖': 'sparkles', '🚫': 'ban', '🖼': 'image', '✏': 'edit', '🕒': 'clock', '⏸': 'pause', '🔥': 'flame', '⭐': 'star', '📰': 'newspaper', '✕': 'close', '×': 'close', '⋯': 'more', '▲': 'up', '▼': 'down', '⌃': 'up', '⌄': 'down', '⛶': 'fullscreen', '↗': 'external', '🏷': 'tag', '🗑': 'trash', '🟥': 'flagRed', '🟨': 'flagYellow', '⬜': 'flagOff', '♪': 'music', '🎵': 'music', '➕': 'plus', '＋': 'plus', '↩': 'undo', '↻': 'repeat', '⟳': 'repeat', '🔄': 'repeat', '♻': 'repeat', '✍': 'edit', '✎': 'edit', '⬆': 'upload', '⬇': 'download', '☁': 'cloud', '🔍': 'search', '🔎': 'search', '🧹': 'broom', '☑': 'select', '✋': 'hand', '📶': 'level', '📊': 'chart', '📈': 'chart', '↕': 'sort', '🔗': 'link', '👤': 'user', '🎧': 'headphones', '🎯': 'target', '👁': 'eye', '⏳': 'clock', '🗓': 'clock'
  };
  window.lxIcon = function (n, cls) {
    return '<svg class="lx-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>';
  };
  // kapaktaki ortam rozeti (video / ses) her yerde aynı
  window.lxVb = (n) => '<i class="vbadge">' + lxIcon(n, 'solo') + '</i>';
  function mount() {
    if (document.getElementById('lxi-sprite')) return;
    const s = document.createElement('div');
    s.id = 'lxi-sprite';
    s.style.display = 'none';
    s.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + Object.keys(P).map((k) =>
      '<symbol id="lxi-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>').join('') + '</svg>';
    document.body.prepend(s);
  }
  const RE = /^(\s*)(🔊|🔈|🔉|🃏|🎬|▶|⏮|⏭|◀|📄|📝|📚|🟡|🌐|📥|📋|✨|💬|🗨|🗣|🎙|📜|📖|🗂|📁|⏱|🎨|⚙|💾|🔁|↶|↺|🤖|🚫|🖼|✏|🕒|⏸|🔥|⭐|📰|✕|×|⋯|▲|▼|⌃|⌄|⛶|↗|🏷|🗑|🟥|🟨|⬜|♪|🎵|➕|＋|↩|↻|⟳|🔄|♻|✍|✎|⬆|⬇|☁|🔍|🔎|🧹|☑|✋|📶|📊|📈|↕|🔗|👤|🎧|🎯|👁|⏳|🗓)️?\s?/u;
  const SKIP = '.lcard,.lrow2,.lrow,.di>b,.di>span:not(.dwhen),.atr,.aen,.pair,.mean,textarea,input,script,style,svg,[data-no-icons]';
  const OK = 'button,summary,b,h2,h3,label,.lx-ai-badge,.lx-btn-ico,.lx-drop-ico,.lx-add-tab span,.lx-text-stats span,.lx-src-ico';
  function walk(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 3) return;
    const base = root.nodeType === 3 ? root.parentNode : root;
    if (!base || !base.closest) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];
    let n = root.nodeType === 3 ? root : tw.nextNode();
    while (n) {
      if (RE.test(n.nodeValue)) hits.push(n);
      n = root.nodeType === 3 ? null : tw.nextNode();
    }
    hits.forEach((t) => {
      const p = t.parentElement;
      if (!p || p.closest(SKIP) || !(p.matches(OK) || p.closest(OK))) return;
      const m = RE.exec(t.nodeValue);
      if (!m) return;
      const name = MAP[m[2]];
      if (!name || !P[name]) return;
      if (/^flag/.test(name) && (t.previousSibling || !p.closest('.dch,.dfx-sheet,.lx-btn'))) return; // cümle içindeki kare emojiye dokunma
      const sp = document.createElement('span');
      sp.innerHTML = lxIcon(name, /^flag/.test(name) ? 'lx-fl' : '');
      const ic = sp.firstChild;
      t.nodeValue = t.nodeValue.slice(m[0].length);
      t.parentNode.insertBefore(ic, t);
      if (!t.nodeValue.trim() && !ic.previousSibling && !t.nextSibling) ic.classList.add('solo');
    });
  }
  let queue = new Set(), raf = 0;
  function flush() {
    raf = 0;
    const q = queue; queue = new Set();
    q.forEach((n) => { if (n.isConnected) walk(n); });
  }
  function start() {
    mount();
    walk(document.body);
    new MutationObserver((recs) => {
      for (const r of recs) {
        r.addedNodes.forEach((n) => { if (!(n.nodeType === 1 && n.classList.contains('lx-i'))) queue.add(n); });
        if (r.type === 'characterData') queue.add(r.target);
      }
      if (!raf && queue.size) raf = requestAnimationFrame(flush);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.lxIconize = walk;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
