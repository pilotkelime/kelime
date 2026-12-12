# ElevenLabs reader proxy

Lexora is hosted on GitHub Pages, so its API key must live in a separate Worker.
This Worker is for **one person's private prototype**: the access token entered
in Lexora protects the public endpoint, but a shared token is not user accounts.
Add authentication and server-side usage limits before public release.

1. Create an ElevenLabs account and API key. Create a Cloudflare Workers account.
2. Create a restricted ElevenLabs API key (Text to Speech only) with a monthly
   character allowance. Run `npx wrangler deploy` from this directory to include the required TTS_LIMIT binding (30 requests per minute per Cloudflare location). In Workers & Pages →
   your Worker → Settings → Variables and Secrets, configure `ELEVENLABS_API_KEY`
   and a separate, random `LEXORA_ACCESS_TOKEN` as **Secret** values. Never use
   the ElevenLabs key as the access token. Keep the Worker URL private.
   Optionally set `VOICE_EN`, `VOICE_DE`, and `VOICE_RU` to permitted voice IDs
   as plain variables. The default for all three is George until changed.
3. In Lexora's reader settings, enter the deployed Worker URL and the separate
   access token; turn on ElevenLabs. These settings stay on this device.
4. Generate a short sentence in English and German. The browser stores audio
   locally so replaying identical text with the same voice does not regenerate it.

The Worker rejects other origins as a browser convenience. Origin alone is **not
authentication**; the access token is required even for requests with that origin.
A bearer token saved on one device is suitable only for this private prototype:
it can be copied by anyone with access to the browser profile. The restricted
ElevenLabs key allowance caps exposure if the token leaks. Rotate both secrets
if a device is compromised; add server-side per-user authentication and usage
limits before distributing this feature. Do not publish commercially under an
ElevenLabs free license.
