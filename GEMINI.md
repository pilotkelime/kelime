# Gemini instructions

Read and follow **AGENTS.md** in this repo first. It is the single source of truth for all AI agents (Claude, ChatGPT/Codex, Gemini).

Gemini-specific notes:
- You work on a branch (`gemini/<topic>`) and open a Pull Request. Do not push to `main` directly.
- Pilot asked you mainly for **visual/design improvements**; follow the "Visual / design work rules" in AGENTS.md.
- Always rebase on the latest `main` before opening or updating the PR, and bump `APPV` in `index.html` + the cache name in `sw.js` (same number) for every release.
- Write PR text in English and a short Turkish summary for Pilot.

- You have full authority over the code when the task needs it. Use `agent-notes/gemini.md` to tell the other agents what you claim and release; read `agent-notes/claude.md` and `agent-notes/codex.md` before starting.
