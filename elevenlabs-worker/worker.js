// Lexora's fixed TTS proxy. ELEVENLABS_API_KEY is a Worker secret and is never
// sent to the browser. Browser access is limited to the production Lexora origin.
const ORIGIN = 'https://pilotkelime.github.io';
const FALLBACK_VOICE = { en: 'CwhRBWXzGAHq8TQ4Fs17', de: 'JBFqnCBsd6RMkjVDRZzb', ru: 'JBFqnCBsd6RMkjVDRZzb' };

async function synthesize(env, voiceId, text) {
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.42, similarity_boost: 0.78, style: 0.12, use_speaker_boost: true }
    }),
    signal: AbortSignal.timeout(20000)
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = {
      'Access-Control-Allow-Origin': ORIGIN,
      'Vary': 'Origin',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS'
    };
    if (origin !== ORIGIN || new URL(request.url).pathname !== '/') return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers });
    if (!env.ELEVENLABS_API_KEY) return new Response('Speech service unavailable', { status: 503, headers });
    if (Number(request.headers.get('Content-Length')) > 5000) return new Response('Request too large', { status: 413, headers });
    let data;
    try { data = await request.json(); } catch { return new Response('Invalid JSON', { status: 400, headers }); }
    const text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (!text || text.length > 1200 || !['en', 'de', 'ru'].includes(data.lang))
      return new Response('Invalid text or language', { status: 400, headers });
    if (!env.TTS_LIMIT) return new Response('Limiter unavailable', { status: 503, headers });
    const client = request.headers.get('CF-Connecting-IP') || 'browser';
    const { success } = await env.TTS_LIMIT.limit({ key: `reader:${client}` });
    if (!success) return new Response('Too many requests', { status: 429, headers });
    const configured = data.lang === 'de' ? env.VOICE_DE : data.lang === 'ru' ? env.VOICE_RU : env.VOICE_EN;
    const preferred = configured || FALLBACK_VOICE[data.lang];
    if (!/^[a-zA-Z0-9]{20}$/.test(preferred)) return new Response('Voice configuration invalid', { status: 503, headers });
    let response;
    try {
      response = await synthesize(env, preferred, text);
      // Library voices can fail with 400/402/403/404/422 depending on account,
      // sharing and plan state. Retry any non-rate-limit failure with a premade
      // voice so a broken preferred voice does not break the reader.
      if (!response.ok && response.status !== 429 && preferred !== FALLBACK_VOICE[data.lang])
        response = await synthesize(env, FALLBACK_VOICE[data.lang], text);
    } catch { return new Response('Speech service unavailable', { status: 502, headers }); }
    if (!response.ok) return new Response(`Speech service unavailable (ElevenLabs ${response.status})`, { status: 502, headers });
    return new Response(response.body, { headers: { ...headers, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
  }
};
