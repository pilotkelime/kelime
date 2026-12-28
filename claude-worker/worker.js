// Lexora's server: Claude API proxy and (/g/*) Google Drive session renewal.
// Claude proxy: ANTHROPIC_API_KEY and LEXORA_PASS are Worker secrets;
// the API key never reaches the browser. Only the Lexora origin, with the app
// password, may call it; only Haiku/Sonnet text requests are forwarded.
const ORIGIN = 'https://pilotkelime.github.io';
const API = 'https://api.anthropic.com/v1/';
// Drive folder "Metni Düzeltilecek" (job files of the phone)
const JOB_FOLDER = '1njkMKpxkQTQrarDmzQdp9n2EYKG_MHBa';
const MODEL_OK = /^claude-(haiku|sonnet)-/;

export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': ORIGIN,
      'Vary': 'Origin',
      'Access-Control-Allow-Headers': 'Content-Type, X-Lexora-Pass',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    };
    const json = (obj, status) => new Response(JSON.stringify(obj), { status, headers: { ...headers, 'Content-Type': 'application/json' } });
    const err = (msg, status) => json({ error: { message: msg } }, status);
    const path = new URL(request.url).pathname;
    if (request.headers.get('Origin') !== ORIGIN) return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    // Google permanent session for the Drive backup (v791). The phone gets a
    // refresh token once; later it renews the one-hour Drive token here with a
    // plain request, so no Google window is needed (screen off included).
    // GOOGLE_CLIENT_SECRET is a Worker secret; nothing is stored on this server.
    if (path.startsWith('/g/')) {
      if (path === '/g/status') return json({ ok: !!env.GOOGLE_CLIENT_SECRET }, 200);
      if (request.method !== 'POST') return err('Bulunamadı.', 404);
      if (!env.GOOGLE_CLIENT_SECRET) return err('Sunucu ayarı eksik (GOOGLE_CLIENT_SECRET).', 503);
      let b;
      try { b = await request.json(); } catch { return err('Geçersiz JSON.', 400); }
      const cid = String(b.client_id || '');
      if (!/^[\w.-]+\.apps\.googleusercontent\.com$/.test(cid)) return err('İstemci kimliği geçersiz.', 400);
      if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_ID !== cid) return err('İstemci kimliği bu sunucuya ait değil.', 403);
      const ask = async form => {
        const g = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ client_id: cid, client_secret: env.GOOGLE_CLIENT_SECRET, ...form }), signal: AbortSignal.timeout(20000) });
        return [g.status, await g.json().catch(() => ({}))];
      };
      try {
        let st, j;
        if (path === '/g/exchange' && b.code) {
          // GIS popup mode: the redirect is "postmessage" (older clients: the page origin).
          [st, j] = await ask({ grant_type: 'authorization_code', code: String(b.code), redirect_uri: 'postmessage' });
          if (st >= 400 && j.error === 'redirect_uri_mismatch') [st, j] = await ask({ grant_type: 'authorization_code', code: String(b.code), redirect_uri: ORIGIN });
        } else if (path === '/g/refresh' && b.refresh_token) {
          [st, j] = await ask({ grant_type: 'refresh_token', refresh_token: String(b.refresh_token), ...(b.scope ? { scope: String(b.scope) } : {}) });
        } else return err('Bulunamadı.', 404);
        const out = { access_token: j.access_token, expires_in: j.expires_in, scope: j.scope, refresh_token: j.refresh_token, error: j.error, error_description: j.error_description };
        return new Response(JSON.stringify(out), { status: st, headers: { ...headers, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
      } catch (e) { return err('Google sunucusuna ulaşılamadı.', 502); }
    }
    // Lesson preparation (v1116): the phone asks to start the owner's scheduled
    // task right away. ROUTINE_TOKEN (secret) can start that one task only;
    // ROUTINE_ID is its id. The caller must own the Drive job folder: the
    // access token it sends is checked against Google and not stored.
    if (path.startsWith('/r/')) {
      if (path !== '/r/fire' || request.method !== 'POST') return err('Bulunamadı.', 404);
      if (!env.ROUTINE_TOKEN || !env.ROUTINE_ID) return err('Sunucu ayarı eksik (ROUTINE_TOKEN / ROUTINE_ID).', 503);
      let b;
      try { b = await request.json(); } catch { return err('Geçersiz JSON.', 400); }
      try {
        const g = await fetch('https://www.googleapis.com/drive/v3/files/' + JOB_FOLDER + '?fields=ownedByMe', { headers: { Authorization: 'Bearer ' + String(b.token || '') }, signal: AbortSignal.timeout(15000) });
        const own = g.ok && !!(await g.json()).ownedByMe, text = own ? '' : await guestJobs(String(b.token || ''), b.jobs); if (!own && !text) return err('Yetki yok.', 403); const r = await fetch(API + 'claude_code/routines/' + encodeURIComponent(env.ROUTINE_ID) + '/fire', { method: 'POST', headers: { Authorization: 'Bearer ' + env.ROUTINE_TOKEN, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'experimental-cc-routine-2026-04-01', 'Content-Type': 'application/json' }, body: JSON.stringify(text ? { text } : {}), signal: AbortSignal.timeout(30000) });
        return json({ ok: r.ok }, r.ok ? 200 : r.status === 429 ? 429 : 502);
      } catch (e) { return err('Görev başlatılamadı.', 502); }
    }
    if (!env.ANTHROPIC_API_KEY || !env.LEXORA_PASS) return err('Sunucu ayarı eksik (ANTHROPIC_API_KEY / LEXORA_PASS).', 503);
    if (request.headers.get('X-Lexora-Pass') !== env.LEXORA_PASS) return err('Sunucu şifresi yanlış.', 401);
    const up = { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' };
    let r;
    try {
      if (path === '/v1/models' && request.method === 'GET') {
        r = await fetch(API + 'models?limit=100', { headers: up });
        const j = await r.json().catch(() => ({}));
        if (r.ok) j.data = (j.data || []).filter(m => MODEL_OK.test(m.id));
        return json(j, r.status);
      }
      if (path === '/v1/messages' && request.method === 'POST') {
        if (Number(request.headers.get('Content-Length')) > 200000) return err('İstek çok büyük.', 413);
        let b;
        try { b = await request.json(); } catch { return err('Geçersiz JSON.', 400); }
        if (!MODEL_OK.test(String(b.model || ''))) return err('Bu model sunucuda kapalı (yalnız Haiku/Sonnet).', 400);
        b.max_tokens = Math.min(Number(b.max_tokens) || 1500, 8000);
        delete b.stream;
        r = await fetch(API + 'messages', { method: 'POST', headers: up, body: JSON.stringify(b), signal: AbortSignal.timeout(120000) });
        return new Response(r.body, { status: r.status, headers: { ...headers, 'Content-Type': 'application/json' } });
      }
    } catch (e) { return err('Claude sunucusuna ulaşılamadı.', 502); }
    return err('Bulunamadı.', 404);
  }
};
// Guest users (v1146): only a registered guest (SHA-256 of the lower-case e-mail), only job files the guest owns; the task gets their ids and names, nothing else.
async function guestJobs(token, jobs) { const get = async p => { const r = await fetch('https://www.googleapis.com/drive/v3/' + p, { headers: { Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(15000) }); return r.ok ? r.json() : null; }; const me = await get('about?fields=user(emailAddress)'), mail = String(me && me.user && me.user.emailAddress || '').trim().toLowerCase(); if (!mail) return ''; const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(mail)))].map(x => x.toString(16).padStart(2, '0')).join(''); if (!GUESTS.has(h)) return ''; const out = []; for (const id of [...new Set(Array.isArray(jobs) ? jobs : [])].slice(0, 6)) { if (!/^[\w-]{10,90}$/.test(String(id))) continue; const f = await get('files/' + id + '?fields=name,ownedByMe,trashed,size'); if (f && f.ownedByMe && !f.trashed && +f.size < 2e6 && /^(anlam|gramer)-is-[a-z0-9]{4,24}\.json$/.test(f.name)) out.push(id + ' ' + f.name); } return out.length ? 'KONUK\n' + out.join('\n') : ''; } const GUESTS = new Set(['75d9dbf5ca1b86986530d189228500e9ccf40ae6589f6ba69c42d1da2ff55d11']);
