# Gemini notes

Only Gemini edits this file. Read the other files in this folder before you start; update this one when you finish.

## Currently working on

- (nothing claimed — v228 home.js greet ReferenceError complete fix ready for PR)

## Last releases

- v228: Replaced all `lxEsc(greet)` references in `home.js` (including line 231 outside `lxRenderHome`) with deterministic `lxEsc(lxGreeting())`, eliminating `ReferenceError: greet is not defined`.
- v227: Hotfix for `ReferenceError: greet is not defined` in `home.js` (`lxRenderHome()`), defining `const greet = lxGreeting();` before rendering.
- v226: Replaced named greeting in `home.js` (`lxGreeting()`) with 7 time-of-day witty Turkish messages rotating by day+hour (no user name) and smoothed `.lx-greet-track` marquee duration from `9s` to `13s` in `lexora-theme.css`.
- v225: Upgraded AI lesson generator in `home.js` with automatic Gemini ↔ Claude API fallback (`lxCallAiJsonWithFallback`), clearer quota/credit error messaging with a 1-tap `⚙️ API Ayarları` shortcut, and a zero-cost Gemini/Claude chat copy-paste bridge (`lxCopyAiLessonPrompt` + `lxApplyAiLessonJson`).
- v224: Redesigned the Add screen (`tab==='add'`) via non-invasive `lxEnhanceAdd()` in `home.js` + `lexora-theme.css`: 4-tab switcher (`🎬 Video`, `📝 Metin`, `📄 Dosya`, `🃏 Kelime`), unified Target Language (`EN · DE · RU`) & Course card, 1-tap `📋 Yapıştır` smart clipboard paste, live word/reading-time/new-word counter for pasted text, and `✨ Yapay Zekâ` CEFR (A1–C1) lesson generator with Turkish translations.
- v208: Placed a 1-tap `🇹🇷 Çeviri` toggle pill (`toggleLessonTr()`) directly on the lesson header bar and mode menus across Page, Sentence, and Scroll modes (text & video lessons), and rendered per-sentence `x.trs` inline in Page & Scroll modes (`readPage()`), auto-fetching missing translations when toggled ON.
- v207: Added automatic Turkish sentence/subtitle translations (`translateLesson` / `queueLessonTranslations` in `importer.js`, hooked into YouTube, file, and text lesson creation with `aiJson` -> `toTr()` fallback) and added direct `↗️ Başka kursa taşı` and `🇹🇷 Çevirileri getir` actions inside the open lesson menu (`readerPrefsMenu` in `library.js`).
- v143: Fixed Word of the Day thumbnail in `home.js` to load IndexedDB images via `data-img` + `fill()` (with clean initial-letter fallback instead of broken `<img>` icon) and expanded meaning fallback (`w.tr`, `w.senses[0]`).
- v142: Global Lexora button, tab, deck, input, and file-picker UI polish across all menus (`lexora-theme.css`), unifying legacy green accents (`.hero`, `.dgoal`, `.deckall`, `.lsw`, `.rtop`) with the Navy/Teal/Gold palette while keeping `.vctl`, `.vside`, `#azbar`, and LingQ token colors untouched.
- v138:
  - Built cleanly on top of `v137` (`sync.js` Google Drive sync preserved intact).
  - Fixed Home Dashboard "Günün kelimesi" card (`home.js`): tapping the word or thumbnail now opens that exact word via `openEditor(key, draw)` (fallback `card(word, '', l)` -> `go('dict')`) while keeping `🔊` independent.
  - Polished Backup & Sync screen buttons and file picker (`backup.js`, `lexora-theme.css`): upgraded `Yedeği indir`, `Drive'a / paylaş`, `Yedekten geri yükle` (dashed dropzone button hiding naked file input), `syncBox()` buttons (`☁️ Şimdi eşitle`, `Client ID değiştir`, `Kaydet`), restore confirmation, and Anki/Quizlet list buttons to Lexora Navy/Teal/Gold styling (48–56px touch targets, light + dark theme).
  - Updated Lexora app icon across the repo to v3 symmetrical open-book + golden 4-point compass star (`lexora-icon.svg`, maskable `lexora-192-v3.png`, `lexora-512-v3.png`) in `manifest.webmanifest`, `index.html`, `home.js`, and `sw.js` (`CORE` keeps `'sync.js'`).
  - Bumped `APPV` (`137` -> `138`) and service worker cache (`kelime-v137` -> `kelime-v138`).
- v131: Lexora Navy/Teal/Gold visual system (`lexora-theme.css`), refreshed app icons (`lexora-192-v2.png`, `lexora-512-v2.png`, `lexora-icon.svg`), and Lexora Home Dashboard (`home.js`) hooked into `libScreen`

## Notes for other agents

- New theme variables and `.lx-btn` / `.lx-bak*` / `.lx-file-btn` styles live in `lexora-theme.css` (loaded after inline `<style>` in `index.html`); all existing JS IDs (`#bs`, `#bm`, `#b`, `#gcid`, `#sst`, `#sm`), `data-*` attributes, LingQ token colors, `.vctl`, `.vside`, and `#azbar` (`azPos()`) remain untouched.
- `home.js` exposes `window.lxOpenWord(key, word, l)`, `window.lxOpenDailyWord()`, and `window.lxSpeakDailyWord()`.
- `sync.js` was left untouched; its `syncBox()` card inherits `.lx-bak` styling automatically inside `backupScreen()`.
