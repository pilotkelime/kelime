# Kelime Atölyesi — rules for AI coding agents (Codex/ChatGPT, Gemini, Claude)

This repo is Pilot's personal language-learning PWA (LingQ reading + Anki SRS + Quizlet modes, English/German, Turkish meanings).
It is deployed by GitHub Pages straight from `main` to https://pilotkelime.github.io/kelime/. **Every push to `main` goes live on his phone.**
More than one AI works on it (Claude, ChatGPT/Codex and Gemini). Follow these rules so nobody overwrites anybody.

## The guide comes first (docs/KILAVUZ.md)
`docs/KILAVUZ.md` (Turkish) is Pilot's rulebook: rules with numbers, a map of what every part does today, an impact table (touch X → also check Y → run tests Z) and known conflicts. **All agents and scheduled tasks that change the app must follow it.**
1. **Before a task:** read the rules and the impact row of the area you touch. It wins over older notes, code comments and past chats.
2. **It is never a reason to refuse Pilot.** His newest instruction wins. If it conflicts with a rule, name the rule and its date, say what else is affected, and propose a solution or ask whether to update the rule too.
3. **Before release:** run the tests listed for the rules you touched. No test for a rule → write one.
4. **In the same release:** update the rule and its status, add a row on top of that section's "Yapılan işler" table (date, version, what, where, rule), and make the same edit in Pilot's doc (link on the first line of the file). If you cannot edit the doc, say so in your notes file.

## Working together without conflicts
1. **Always start from the latest `main`** (`git pull --rebase origin main`) and keep each change small.
2. **ChatGPT/Codex and Gemini: work on a branch and open a Pull Request.** Do not push directly to `main`. For Lexora updates Pilot asks you to make, test the change, merge its PR, and verify the live GitHub Pages release without asking again. If Pilot asks to defer publication or review a change first, follow that instruction.
3. Claude pushes small commits to `main`, and always rebases on the latest `main` first.
4. If a rebase/merge conflict appears, keep **both** sides' intent; never delete another agent's feature to make a conflict go away.
5. Write the commit/PR message in English, and the user-facing summary in Turkish.

6. **One visual agent at a time.** Before you start, run `gh pr list` (or look at the Pull Requests tab). If another agent has an open PR touching the same files (usually `index.html` CSS), wait for it to be merged or work on different screens. Name branches `<agent>/<topic>` (e.g. `gemini/dictionary-look`, `codex/review-screen`).
7. **Pilot has given Gemini and ChatGPT/Codex full authority to change any area** (visuals, layout, code) when the task needs it. Prefer targeted edits so other agents' changes merge cleanly; a large rewrite is allowed if Pilot asked for it, but announce it first in your notes file (below) and keep the Data safety rules intact.
8. **Talk through the notes files.** Each agent owns exactly one file in `agent-notes/` (`claude.md`, `gemini.md`, `codex.md`) and edits only its own. At the **start** of every task read all three; at the **end** update yours: what you are working on (areas/files you claim), what you released (version number, one line), and anything others must know.
9. **Version numbers keep increasing.** Take the highest `APPV` on `main` and add 1. Never reuse or lower a number. Use `bash tools/bump-version.sh` (it reads `origin/main`, bumps `index.html` and `sw.js` together). Tests no longer hard-code a version; `tests/version-sync.cjs` checks the two match.

## Visual / design work rules
- Do not rename or remove element `id`s, `data-*` attributes or CSS classes that the JS uses (search the JS files first: `grep -n "classname" *.js`). Restyle with CSS; change markup only when needed.
- Keep behavior identical: a styling pass is not a feature change unless Pilot asks.
- Keep the LingQ-style reader and video screens' layout (bottom bar `.vctl`, side buttons `.vside`, sticky headers) working; the dictionary's A–Z rail (`#azbar`) must stay visible below the sticky header (`azPos()`).
- Check light **and** dark theme and a ~390×844 viewport; no horizontal scroll; tap targets ≥ 44px.
- Include before/after screenshots in the PR description.

## Names that must NOT change (renaming the app's display name is fine)
- Repo name `kelime` and the GitHub Pages URL; `start_url`/`scope`/`id` in `manifest.webmanifest`; IndexedDB names `kelime-data` and `kelime-img`; every `localStorage` key (`kelime-ai`, `kelime-ext`, …); the service-worker cache prefix `kelime-vNN`. Changing these loses or hides Pilot's data or breaks the installed app.
- Changing the display name or icons (`name`/`short_name` in the manifest, `<title>`, header text, icon files) is allowed; bump the version so the service worker refreshes.

## Never truncate files
- Do not write a file with a tool that opens it for writing before reading it (e.g. `open(f,'w').write(open(f).read())`). Run `wc -c` on any file you edit before committing; an empty or much smaller file means something went wrong.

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
- `tireli.js` — hyphenated words: half LingQ cards → whole word, special hyphens in lesson text.
- `lingq.js` — word sheet (`card()`), tokenizer/colors (`tokHtml`, `wcls`), senses, "Karşılaştığın yer".
- `lemma.js` — dictionary screen, filters, lemma/inflection linking.
- `anki.js` — Anki review (FSRS-6/SM-2), card rendering, `.apkg` helpers. `ankistats.js`, `browser.js`, `editor.js`, `exporter.js`.
- `stats.js` — coins, daily goal, streak, reading/listening time.
- `ai.js` — Claude/Gemini helpers and the free "Claude ile hazırla" bridge.
- `study.js`, `quiz.js` — Quizlet-style modes. `importer.js`, `lingqcsv.js` — imports. `backup.js` — backups.

## Style
- UI text is Turkish. Keep LingQ-like look: blue = new, yellow 1–4 = LingQ levels, no color = known, pink/rose = proper names (auto-detected or marked).
- Mobile first; big tap targets; no horizontal overflow.
