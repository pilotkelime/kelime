# Kelime Atölyesi — rules for AI coding agents (Codex, ChatGPT, Claude)

This repo is Pilot's personal language-learning PWA (LingQ reading + Anki SRS + Quizlet modes, English/German, Turkish meanings).
It is deployed by GitHub Pages straight from `main` to https://pilotkelime.github.io/kelime/. **Every push to `main` goes live on his phone.**
More than one AI works on it (Claude and ChatGPT/Codex). Follow these rules so nobody overwrites anybody.

## Working together without conflicts
1. **Always start from the latest `main`** (`git pull --rebase origin main`) and keep each change small.
2. **ChatGPT/Codex: work on a branch and open a Pull Request.** Do not push directly to `main`. For Lexora updates Pilot asks you to make, test the change, merge its PR, and verify the live GitHub Pages release without asking again. If Pilot asks to defer publication or review a change first, follow that instruction.
3. Claude pushes small commits to `main`, and always rebases on the latest `main` first.
4. If a rebase/merge conflict appears, keep **both** sides' intent; never delete another agent's feature to make a conflict go away.
5. Write the commit/PR message in English, and the user-facing summary in Turkish.

## Release checklist (every change)
- Bump `const APPV=NN` in `index.html` **and** `kelime-vNN` in `sw.js` to the same next number (the service worker cache name must change or phones keep the old version). If your PR and another change both bump the number, take the higher one +1 when merging.
- No build step: plain HTML/CSS/JS files loaded by `index.html`. Keep it that way.
- Test in a phone-sized viewport (≈390×844), light and dark mode.

## Data safety (most important)
- All user data lives in the browser (IndexedDB `kelime-data`, images in `kelime-img`). Code changes must stay **backward compatible** with existing data: never rename/remove fields of `D.words`, `D.texts`, `D.courses`, `D.log` without a one-time migration flag (see `D.lvSync`, `D.ofFix`, `D.lemLink` in `index.html`).
- Never delete words, levels, Anki cards (`note`, `sc`) or review history as a side effect. Deleting a lesson must not touch words.
- Never put API keys in the repo or in backups (keys stay in `localStorage['kelime-ai']`).

## Map of the code
- `index.html` — styles, boot, storage (`save()`/`flush()`), `draw()` router, add/import screens, `.apkg` import.
- `library.js` — library, courses, text reader (pages/sentences, read-aloud), video lessons (YouTube + subtitles), AI chat links.
- `lingq.js` — word sheet (`card()`), tokenizer/colors (`tokHtml`, `wcls`), senses, "Karşılaştığın yer".
- `lemma.js` — dictionary screen, filters, lemma/inflection linking.
- `anki.js` — Anki review (FSRS-6/SM-2), card rendering, `.apkg` helpers. `ankistats.js`, `browser.js`, `editor.js`, `exporter.js`.
- `stats.js` — coins, daily goal, streak, reading/listening time.
- `ai.js` — Claude/Gemini helpers and the free "Claude ile hazırla" bridge.
- `study.js`, `quiz.js` — Quizlet-style modes. `importer.js`, `lingqcsv.js` — imports. `backup.js` — backups.

## Style
- UI text is Turkish. Keep LingQ-like look: blue = new, yellow 1–4 = LingQ levels, no color = known, lavender = auto-detected names.
- Mobile first; big tap targets; no horizontal overflow.
