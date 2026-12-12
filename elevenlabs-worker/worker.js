// Deploy as a Cloudflare Worker. Set ELEVENLABS_API_KEY and LEXORA_ACCESS_TOKEN
// as Worker secrets; never commit either value or expose the ElevenLabs key.
const ORIGIN = 'https://pilotkelime.github.io';
const DEFAULT_VOICE = 'JBFqnCBsd6RMkjVDRZzb'; // Premade George.

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = { 'Access-Control-Allow-Origin': ORIGIN, 'Vary': 'Origin',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS' };
    if (origin !== ORIGIN || new URL(request.url).pathname !== '/') return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers });
    if (!env.ELEVENLABS_API_KEY || !env.LEXORA_ACCESS_TOKEN ||
        request.headers.get('Authorization') !== `Bearer ${env.LEXORA_ACCESS_TOKEN}`)
      return new Response('Unauthorized', { status: 401, headers });
    if (Number(request.headers.get('Content-Length')) > 5000) return new Response('Request too large', { status: 413, headers });
    let data;
    try { data = await request.json(); } catch { return new Response('Invalid JSON', { status: 400, headers }); }
    const text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (!text || text.length > 1200 || !['en', 'de', 'ru'].includes(data.lang))
      return new Response('Invalid text or language', { status: 400, headers });
    if (!env.TTS_LIMIT) return new Response('Limiter unavailable', {status:503,headers});
    const {success} = await env.TTS_LIMIT.limit({key:'personal-reader'});
    if (!success) return new Response('Too many requests', {status:429,headers});
    const voice = data.lang === 'de' ? env.VOICE_DE : data.lang === 'ru' ? env.VOICE_RU : env.VOICE_EN;
    const voiceId = voice || DEFAULT_VOICE;
    if (!/^[a-zA-Z0-9]{20}$/.test(voiceId)) return new Response('Voice configuration invalid', { status: 503, headers });
    let response;
    try { response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2' }), signal: AbortSignal.timeout(20000)
    }); } catch { return new Response('Speech service unavailable', { status: 502, headers }); }
    if (!response.ok) return new Response('Speech service unavailable', { status: 502, headers });
    return new Response(response.body, { headers: { ...headers, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
  }
};
