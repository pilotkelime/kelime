# ElevenLabs reader proxy

Lexora is hosted on GitHub Pages, so its ElevenLabs API key lives only in this
Cloudflare Worker. The production app uses the fixed Worker URL; users do not
enter an API key, Worker URL, or connection code on their devices.

The Worker requires:

- `ELEVENLABS_API_KEY` as a restricted Cloudflare secret (Text to Speech only,
  with an account-side usage cap).
- `TTS_LIMIT`, the Wrangler rate-limit binding in `wrangler.jsonc`.
- Optional `VOICE_EN`, `VOICE_DE`, and `VOICE_RU` variables. When a configured
  Voice Library voice is unavailable on the current ElevenLabs plan, the Worker
  retries with a permitted premade voice.

Run `npx wrangler deploy` from this directory. Requests are accepted only from
the production Lexora browser origin, validated, limited to 1,200 characters,
and rate-limited per Cloudflare client IP. The provider key is never returned.

Origin checks are not user authentication. Keep the ElevenLabs key restricted
and capped, monitor usage, and add real user authentication before distributing
the endpoint to unrelated users. Do not publish commercially under an
ElevenLabs free license.
