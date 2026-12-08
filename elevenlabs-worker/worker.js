// Deploy as a Cloudflare Worker. Set ELEVENLABS_API_KEY and LEXORA_ACCESS_TOKEN
// as Worker secrets; never commit either value or expose the ElevenLabs key.
const ORIGIN = 'https://pilotkelime.github.io';
const VOICE = 'JBFqnCBsd6RMkjVDRZzb'; // Premade George; change after listening to voices.

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = { 'Access-Control-Allow-Origin': ORIGIN, 'Vary': 'Origin',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS' };
    if (origin !== ORIGIN) return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers });
    if (!env.ELEVENLABS_API_KEY || !env.LEXORA_ACCESS_TOKEN ||
        request.headers.get('Authorization') !== `Bearer ${env.LEXORA_ACCESS_TOKEN}`)
      return new Response('Unauthorized', { status: 401, headers });
    let data;
    try { data = await request.json(); } catch { return new Response('Invalid JSON', { status: 400, headers }); }
    const text = String(data.text || '').trim();
    if (!text || text.length > 1200 || !['en', 'de', 'ru'].includes(data.lang))
      return new Response('Invalid text or language', { status: 400, headers });
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', language_code: data.lang })
    });
    if (!response.ok) return new Response('Speech service unavailable', { status: 502, headers });
    return new Response(response.body, { headers: { ...headers, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
  }
};
