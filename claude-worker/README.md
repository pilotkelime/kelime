# lexora (Claude API proxy)
Cloudflare Worker `lexora` → https://lexora.askarhanifi.workers.dev
Secrets (Settings → Variables and Secrets, type Secret): `ANTHROPIC_API_KEY`, `LEXORA_PASS`.
The app sends `X-Lexora-Pass`; the password is stored only in the phone's `localStorage['kelime-ai'].cpass`.
Deploy: paste worker.js in the dashboard (Edit code → Deploy) or `npx wrangler deploy` here.
