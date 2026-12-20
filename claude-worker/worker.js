// Lexora's Claude API proxy. ANTHROPIC_API_KEY and LEXORA_PASS are Worker secrets;
// the API key never reaches the browser. Only the Lexora origin, with the app
// password, may call it; only Haiku/Sonnet text requests are forwarded.
const ORIGIN = 'https://pilotkelime.github.io';
const API = 'https://api.anthropic.com/v1/';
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
