# lexora (Claude API proxy)
Cloudflare Worker `lexora` → https://lexora.askarhanifi.workers.dev
Secrets (Settings → Variables and Secrets, type Secret): `ANTHROPIC_API_KEY`, `LEXORA_PASS`, `GOOGLE_CLIENT_SECRET` (v791: the Web client's secret from Google Cloud; `/g/exchange` and `/g/refresh` renew the Drive session without a Google window; `/g/status` tells the app whether it is set).
The app sends `X-Lexora-Pass`; the password is stored only in the phone's `localStorage['kelime-ai'].cpass`.
Deploy: paste worker.js in the dashboard (Edit code → Deploy) or `npx wrangler deploy` here.
`/r/fire` (v1116) starts the scheduled task "Ders hazırlama Lexora" right after a lesson is added. Secrets: `ROUTINE_TOKEN` (generated in the task's API trigger panel; it can start only that task), `ROUTINE_ID` (`trig_…`). The caller must own the Drive job folder.
Guests (v1146): a registered guest (SHA-256 of the e-mail in `GUESTS`) may start the task for up to 6 job files the guest owns; only their ids and names are passed on as `text`.
