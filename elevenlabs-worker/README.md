# ElevenLabs reader proxy

Lexora is hosted on GitHub Pages, so its API key must live in a separate Worker.
This Worker is for **one person's private prototype**: the access token entered
in Lexora protects the public endpoint, but a shared token is not user accounts.
Add authentication and server-side usage limits before public release.

1. Create an ElevenLabs account and API key. Create a Cloudflare Workers account.
2. Deploy `worker.js` as a Worker. Configure `ELEVENLABS_API_KEY` and a separate,
   random `LEXORA_ACCESS_TOKEN` as encrypted Worker secrets. Never use the
   ElevenLabs key as the access token.
3. In Lexora's reader settings, enter the deployed Worker URL and the separate
   access token; turn on ElevenLabs. These settings stay on this device.
4. Generate a short sentence in English and Russian. The browser stores audio
   locally so replaying identical text with the same voice does not regenerate it.

The Worker rejects other origins as a browser convenience. Origin alone is **not
authentication**; the access token is required even for requests with that origin.
The first voice is the ElevenLabs premade George. Replace `VOICE` with an allowed
voice ID after comparing voice samples. On the free plan do not use Voice Library
voices unavailable to the API, and do not publish commercially under the free
license.
