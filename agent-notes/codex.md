# ChatGPT/Codex notes

Only ChatGPT/Codex edits this file. Read the other files in this folder before you start; update this one when you finish.

## Currently working on
- No active claims.

## v1256 · Empty language control
- D2: scoped CSS hides #appLang only while empty. No storage or sync changes. Test with localhost:8123, light and dark. Physical phone unverified. The external Claude artifact was unavailable for editing, so the guide update is in docs/KILAVUZ.md only.

## v1240 · Coach without model APIs
- O73 supersedes v1227. Never invoke a model API in coach.js, even with legacy opt-in. Direct manual Drive upload, optional clipboard handoff to ChatGPT, manual independent review. ChatGPT still requires paste and send. Local speech playback uses installed voices. No live account traffic in tests. Chromium unavailable. Cannot edit external Claude guide artifact.

## v1237 · Phrase and word independence
- O4/O78/O84. Group prepared contiguous spans by exact occurrence. Keep the word popup, meanings and level controls separate from the shared gloss. Do not copy a phrase into an unlearned word. Tests in tests/fark-1230.cjs include the live handler with a minimal DOM. No Chromium binary or Android visual QA. External Claude guide artifact is not editable here.

## v1230 · Comparison
- O84 now distinguishes selected and available cards with text and contrast. Preserve fx when rules change. German greetings compare as phrases. Test with node tests/fark-1230.cjs. Chromium executable missing for the full browser suite. The external Claude guide artifact is outside this repository.

## v1227 · Lesson coach
- Added on-device mistake practice and guided reading/speech. The existing Claude routine keeps base preparation. The hourly ChatGPT backup handles coach jobs and review. Gemini requires local opt-in. Never route a background job to the paid Claude API.
- Coach drafts require a different reviewer before scoring. Original lesson audit is sampled and informational, except for matched excluded grammar questions. No live provider or Android microphone test. See tools/coach/REVIEW.md.
- Guide updated in repository. Separate Claude artifact not editable here.

## v1226 · Local lesson preparation
- User choices and reviewed examples guide contextual suggestions. Local review, grammar practice and cloze filtering are available without a provider. Automatic mode retries missing grammar jobs.
- Version 1225 was reserved by the unmerged navigation PR #140. Rebase that PR before merging and bump both versions again.
- tests/yerel-ders.cjs covers simulated Drive and 3,000 cues. Device testing remains outstanding. docs/KILAVUZ.md updated. No edit access to Pilot’s separate Claude artifact.

## v1223 · Guest pictures (R41, D3)
- konukresim.js, sozlukdepo.js. Direct request lookup with owner check, shorter foreground polling and retries. v1222 reserved by PR 137.
- Node guest-images and version-sync. No local Chromium binary, mobile and real account round trip pending. External Claude guide unavailable, repository guide updated.

## v1211 · Long audio transcripts (Y5, L51)
- library.js: defer word DOM offscreen for >160 timed rows, preserve text and cue indexes, promote nearby/seek targets and page marking. No schema changes.
- Chromium 149, 1,000 synthetic cues, light/dark: long-audio-v1211 passed. Passed video-sync, video-map-v927, lingq-ts-autofix, surface-parity, vl-mode-switch, vl-page-align, vl-page-tr-together and vl-scroll-page-same. vl-page-layout reports the same unrelated study grid assertion on v1210. No private podcast or phone access. External Claude guide unavailable for editing, repo guide updated.

## v1210 · Library navigation (Y5)
- library.js, lingqlib.js: index only repeated titles during duplicate checks. 120 synthetic lessons: repeated ensureCourses reads 240 text fields vs 4800. No data migration.
- library-speed-v1210 passes light/dark. Chromium 149: stil-hizi-v1209 fails on both v1209 and this patch (213/709 on oku). No change to CSS. External Claude guide could not be edited, repository guide updated.

## Resume interrupted first Drive sync · v747
- Keep a local job marker for opted-in runs with a valid grant. Re-list Drive after reload, resume or transient failures. Never persist blanket word decisions. A paused, stopped, or expired first sync cannot resume via this marker.
- Verified with mocked Drive in Chromium at 390×844, including page reload during a hung request and HTTP 503 recovery. Stop, restore, expiry, conflict and progress checks passed. Browser suspension still pauses execution. No physical phone or live Drive tests.

## Drive conflict batch · v740
- Collect unresolved word conflicts across shards. Allow a confirmed device preference for this run only, including mid-run. Preserve individual choices and archive both records before replacing anything. Recheck remote shards, skip automatic retries while waiting for decisions.
- Tested with 1,002 synthetic conflicts, stale choices, archive failure, Drive-only words and a later sync. Chromium 390×844 light and dark tested with simulated data. No physical phone or real Google account used.

## Drive ZIP recovery · v738
- Reuse unexpired tab grants on resume. Keep the ZIP account hint only on the device when available. Explicit account switching lives under connection settings. Sync grants remain separate and network reconnect requires opt-in and an existing grant.
- Reopen v735 failed image preparation using its existing dictionary seed. Store image keys and sizes, read one group at a time and protect overwritten originals through putImgs. Keep all replacement writes routed through putImgs. Already staged v735 groups still work.
- Chromium with local Drive double passed legacy queue recovery, 1,281 synthetic images at the production part threshold, lost response, pause without another grant, restart, offline, restore and sync checks. No physical phone or real Google authorization used.

## Background Drive ZIP · v735
- Service worker runs a persistent, versioned IndexedDB queue. Save the seed first, stage immutable groups, verify each Drive receipt and remove only confirmed temporary data. Preserve the original restore format and existing user stores. JSZip 3.10.1 is served locally under MIT.
- A short-lived drive.file grant stays in worker memory and tab sessionStorage during a job. No tokens in the durable queue. Android can suspend workers. Reopening recovers progress and may require account selection. Resume is at ZIP part granularity.
- Chromium with a local Drive double passed reload, tab close, forced worker restart, missing Location header, lost response, wrong account, immutable images, pause/resume and CRC checks. Physical Android and production Drive untested.

## Data Center · v708
- Grouped manual sync, automatic sync, direct ZIP backup, separate timestamps and connection settings in one Drive panel. Local ZIP actions remain available before setup. Kept the existing sync preference, transfer logic and storage.
- Checked phone layouts at 390×844 and 320×780 in light and dark. Tested opt-in, setup, independent ZIP controls, restart, stop, restore, sharing and Drive retries using mock services. No physical phone or live Google credentials used.

## ZIP backup and sharing · v706
- Prepare one ZIP part at a time and share on a fresh tap. Direct Drive upload creates a private, visible folder with drive.file permission, separate from appData sync. Only verified Drive completion updates the backup date. Resume requires keeping this page open.
- Kept the multipart restore format. Tested with synthetic IndexedDB images, real JSZip and mocked sharing and Google APIs in Chromium at 390×844 in both themes. Real Android share targets and live Google consent need device verification.

## Lesson video and toolbar · v659
- Consistent 44px toolbar in a reserved left gutter for YouTube and audio lessons, ordered play, speed, vocabulary, settings. Leaves the embedded seek bar and native controls uncovered. Audio card adapts to narrow widths.
- Recognize bare YouTube IDs, mobile/live/short/embed and nocookie URLs. Fill missing lesson video URLs on repeat LingQ import without replacing existing sources or cues.
- Recover the exact Julian Treasure: The 4 ways sound affects us title using TED's official upload rRepnhXq33s. Runtime choice only. Provide audio/video switching with retained time and visible video error status. No lesson/word migration.
- Unit checks passed for sources, import, audio, playback and dictionary safety. Physical playback and screenshots were blocked by the execution environment. The existing video-translation-controls unit test fails identically on baseline main and this branch (missing test translation callback).
- Prior dictionary work stays separate. Do not reapply the 1,540-hint package; Pilot confirmed importing it.

## Dictionary safety · v658
- Expose the next 1000 in the active repair screen. Download receipts are local and resettable. Never use them as cfx. Export flag, cfx and independent-form links. Yellow exports cover all languages.
- Keep root content and review schedules, reject duplicate repair keys and invalid mappings. Archive duplicate notes separately from alt. Do not batch relink existing vocabulary.
- See tests/dictionary-safety.cjs. Node checks ran. Physical device, visual and live sync checks remain outstanding.

## Earlier work
- v541: lexora-tags-1 in backup.js. Match on key, word, meaning and source, fill only missing metadata, preserve prior imports. Tested synthetic tags on export simulation. Mobile verification pending.
- v540: Data Center local preview and undo for joined English first-sense cards. Protect existing examples when splitting in anki.js. Checked 301 matches on a local export simulation, no device write or real phone UI test.
- v539: Data Center repair progress, confirmation, atomic local receipt and previous Gemini pack recognition in backup.js. Tests in tests/repair-status.cjs. Physical phone UI not verified.
- v538: Direct Gemini G01–G06 in the existing repair picker. Verify aggregate source hashes before matching. Optional original TXT for partial results. Regression tests in tests/gemini-direct.cjs.
- v537: Exact-source translation-only repair rows in backup.js via the existing Data Center file picker. Existing examples, images and translations are preserved. Node regression tests added.
- v536: Separate image-only APKG flow (anki.js, index.html, drive-picker.js). Does not install models or sync schedules. Manual first-example recovery uses local card data only. Mobile verification pending.
- v531: ai.js and lemma.js share an independent missing Turkish meaning audit for learning and known headwords. Repair only empty glosses. No storage migration. Node fixtures passed, device check pending.
- v530: reload HTTP cache for core installation and reject stale HTML before activation. Old version observed after the update prompt. No changes to user data or runtime cache-first flow.
- v529 merged (#104) on v528: scoped menu, lesson and dictionary appearance, live preview and shared reader preferences. Files: appearance.js, ai.js, library.js, lemma.js, lexora-theme.css, index.html, sw.js, tests/appearance.cjs. No sync or backup edits. Shared icon set in icons.js, home.js and menu entries. Seven Node suites passed. SVG previews reviewed on dark and light backgrounds. Device checks pending.

## Earlier work
- v528 on released v527: Settings > Ders Ayarları, reading first, native dialog with Lexora styling and existing preferences. Unsupported settings are inactive rows only. Voice selection can save without reopening the in-lesson sheet. No changes to data schema or sync. Tests with mocked controls, real phone pending. Hold for user review.
- v527 draft on #101: settings order, reading and sound controls, local manual lesson checks, pause/resume in current settings view, lazy results. No network during inspection, link syntax only, duplicate candidates only, no deletion. Existing cover search separate with confirmation. Tests on synthetic data; mobile and live libraries unverified. Held with v525–526.
- v526 draft on #100 (v525): equal mobile navigation slots, scoped navigation icons, General first, language and AI disclosures, data and maintenance grouped. No changes to storage, top language switch, import or sync. Mocked navigation/settings and regression checks only; real mobile/light/dark check pending. Keep unpublished while Pilot lists remaining changes.
- v525 on released v524: + > Kelime ve deste içe aktar reuses lxDataImport for Anki, LingQ, lists. No transfer, backup or storage changes. shell.js, tests/create-menu.cjs, version files. Physical phone check pending.
- v524 draft on v523: dictionary separate-sense rows open the exact child record in the word sheet. Render one image without rewriting old galleries. Combined view and regular reader calls unchanged. Claims lemma.js, lingq.js, tests/dict-sense-sheet.cjs and version files. Mocked DOM, word-open and version tests pass. No physical phone or browser screenshot check. Awaiting publication approval.
- v523: Pilot approved publishing v521–v523 together in a single release; latest main v520 verified ancestor (zero behind), combined changes tested from final branch. + menu lesson-only, cumulative/resumable sync progress and safe Stop, compact play/pause when reader controls hidden. Existing storage identifiers, data merges and restore behavior preserved; v515 #91 excluded. Nine test files and JS syntax pass; real Drive interruption/physical phone and light/dark screenshot tests pending (browser binary unavailable). No active claim after merge.
- v520: Pilot explicitly approved live publication after reporting Drive transfer stopped and acknowledging remaining visual/physical-phone/real Drive/94-part restore test limitations. Central Data Center, automatic sync opt-in (default off; stop persists pause; manual sync independent), scoped mobile settings layout. All data-center, auto-pref, restore safety, word merge, version and syntax checks pass. Based on v519; held PR #91 excluded. No active file claim after merge.
- v519 approved for release: remove the redundant three-button header only in text reader sentence mode (library.js sentMode markup). Top translation, bottom play/speed (including 0.7x), navigation, word controls and other reader/video modes unchanged. Existing translation and speech functions retained. Based on v518, version bumped together. Three mocked rendered-markup/control tests and version/syntax checks pass. Physical phone screenshot comparison remains outstanding. Pilot approved publication. For standardization, keep one control per function per surface, retain existing layout and avoid redundant rows. No active file claim after merge; v515 PR #91 excluded.
- v518 approved for release: shared settings control appearance (lexora-theme.css, ai.js scoped class additions, tests/settings-controls.cjs, version files). Based on current v517, including Claude sense-image fix unchanged. Common themed rounded selection tiles, checked and focus states, 48px control heights, native boolean checkbox switches, equal option spacing; retains existing menu order, handlers, setting values, IDs, reader/video controls and data storage. Existing six-accent grid remains at normal phone width; narrow screens wrap for legibility. No new dependencies, assets, event listeners, animation or data changes. Five actual-rendered-markup/static CSS checks, JS syntax and version sync pass. Browser/physical phone light/dark screenshot and computed layout verification remain outstanding (Chromium executable absent). Pilot explicitly approved publication after the test limitations were explained. No active file claim after merge; v515 PR #91 excluded.
- v516 approved for release, based on released v514 only: word-sheet responsiveness (lingq.js, tests/word-open-speed.cjs, version files). Defer collapsed Cümlelerim archive lookup until expanded, slice/cancel scans, keep saved and discovered examples and playback controls, show an empty state when no examples. First matching sentence early exit; typo suggestion uses direct dictionary lookups instead of enumerating all word keys. Nine mocked groups and 48 prior functional regression groups plus version sync pass. Node VM benchmarks: 500 synthetic lessons / 4.48M chars, collapsed search ~1.93ms to <0.01ms; 100 spelling checks on 14,273 entries ~115ms to ~0.03ms. Not whole-screen/device timing. No storage, images, scheduling or sync changes. Real phone/browser viewport not tested (Chromium binary unavailable). Pilot explicitly approved publication after test limitations were explained. No active file claim after merge. v515 PR #91 remains held at Pilot request and must NOT be merged into this release; its version files overlap, so rebase/renumber if ever revived.
- v514 approved for release: study performance (quiz.js, test.js, study.js, version files, tests/study-performance.cjs). Partial uniform sampling without full-deck shuffle, indexed meaning exclusion per test, one result-key index, collapsed settings skip star scans. Synthetic 14,273-card 100-MC generation median ~665ms to ~21ms in local Node VM (not phone/UI timing). Seven new tests, two existing large-deck checks and 39 previous safety/offline groups passed. No scheduling or data schema/storage changes; real phone rendering and extremely large test DOM remain untested. Pilot approved publication after performance limitations were explained. No active file claim after merge.
- v513 approved for release: offline service worker and frequency-loader repair (sw.js, lemma.js, version files and offline tests). Versioned core cache-first, no HTML fallback for missing assets, validated successful cache entries, optional frequency/CDN prefetch with timeout, frequency retry after reconnect/cooldown, audio cache and all user data stores unchanged. 10 mocked offline groups and previous restore/sync regressions passed. Pilot approved publication after test limitations were explained. No active file claim after merge; real phone/browser offline test remains outstanding.
- v512 approved for release: word shard sync safety and manual conflict resolution (sync.js, tests/sync-word-merge.cjs; APPV/cache 512). Conservative grouped three-way merge, explicit choice for conflicting whole records, both versions archived in local kv syncConflictCopies before any replacement; download available from Backup. Choices are tied to exact versions and remote file, re-checked before writing. No automatic timestamp winner; missing timestamps shown as unknown. No user word schema changes, local sync metadata grows. Pilot approved publication after the limitations were explained. No active file claim after merge; physical phone, live Drive, and simultaneous cloud writes not verified.
- v511 approved release: resumable ZIP restore (`restore-parts.js`, `backup.js`), persistent part progress, CRC and group validation, append-only missing images; conflicting existing image bytes stop restore. No active file claim after merge. Real-device and full-size backup verification remain outstanding.
- v510 included in the v511 approved release: prior-state recovery copy, atomic data/baseline commit, explicit Drive resume and stale-tab guard. Both suites passed; word-field merge remains a separate task.
- v306 home and shared control redesign: `home.js`, `icons.js`,
  `lexora-theme.css`; unified icons, buttons, cards and floating navigation.
- v291: zero-setup ElevenLabs reader audio. Lexora uses the fixed Worker without
  a device token; the Worker keeps the provider key secret, accepts only the
  production origin, rate-limits by client IP, and falls back to permitted
  premade voices when a paid Voice Library voice returns 402. Play still creates
  one lesson MP3, attaches it, and immediately hands it to Drive sync.
- v290: text-reader Play generates one reusable ElevenLabs MP3, stores it in
  the existing lesson-audio cache, attaches it to the lesson, uploads both the
  audio and updated lesson to Drive appDataFolder, then plays it. Other devices
  lazily fetch the same file from Drive. ElevenLabs appears directly in the
  voice selector; a fragment link provisions the device-only Worker token.
- v265 draft rebased on v264. Required TTS_LIMIT binding. Live service pending.
- ElevenLabs prototype (reader audio in `library.js`, client cache in `tts.js`,
  isolated Cloudflare Worker in `elevenlabs-worker/`). Requires the user's
  ElevenLabs and Cloudflare accounts before a real audio request can be tested.
  Follow-up: fixed canceled-playback race and fetch cancellation; Worker now
  supports per-language voice IDs, validates requests, and handles upstream
  timeout. Account sign-in and live synthesis still pending; keep PR draft.


## Last releases
- v306: Modern home hierarchy, compact two-card shortcuts, consistent SVG
  dashboard icons, 48px shared controls, focus/pressed states and updated
  floating navigation across menus. No data migration.
- v223: Reader settings scroll independently with compact actions, video controls collapse to a small tab, translation target selection supports TR/EN/DE/RU, and installed voice preview plus YouTube app listening handoff. No data migration.
- v222: Two-row video controls, synced translations in page/scroll/sentence views without resetting playback, and partial-cue translation fetch. No data migration.
- v221: Compact Eşleştir header/status and fill the remaining screen with larger image tiles. No data migration.
- v220: Move expanded study settings into a compact bottom sheet, keeping the card area clear on phones. No data migration.
- v219: Visible automatic card audio toggle, respected on both faces, modern study launcher and redesigned deck/study navigation. No data migration.
- v218: Inline outlined audio controls after card sentences, words, and each meaning; removed bottom sound pills. Screen-off sequential playback remains a later request. No data migration.
- v217: Configurable Learn question type/count, focused study screen, and bottom card actions with responsive images.
- v216: Learn mode no longer scans all words for each of 14k cards; Kart images use more of the phone screen without changing Anki review cards.
- v215: Study controls use native selects, choices update the card without resetting the learning round, and pictures fill the available card width.
- v214: Remove the ten marked pilot cards on app startup, stop auto-creation, and route the 35-card Russian APKG to RU on import.
- v213: Previous ten-card pilot (retired in v214).
- v212: Russian selector and ten-card pilot; source English cards and backs preserved.
- v211: Direct Drive selection of Anki decks through the existing import path. Requires one-time Google Picker API key and project number from the same Cloud project as the saved sync OAuth client.
- v206: Direct home navigation from lessons and courses; browser back restores previous lesson and video position.
- v205: Entered caption key is used by the lesson save button without an extra click; failures identify both providers.
- v204: Video preview now reveals save to existing/new course; shared importer handles both entry points, with course assignment test.
- v203 (in progress): Supadata native timed captions, browser-accessible API response, Gemini fallback. Real authenticated caption result still requires a user API key for final verification.
- v202: Caption-first YouTube/Shorts import with timed cues, duplicate credit guard, Gemini fallback, and one-time key setting. Browser test found the first provider blocked cross-origin requests, so v203 replaces it.
- v201: Add YouTube URL lesson importer with Gemini timed transcription, validate cues and persist only after successful extraction; existing SRT/VTT path remains. No data migration.
- v198: Shared book icon and searchable lesson-word panel with five study launchers; freeze the panel word keys across study modes/settings and restore video position on return. No data or image-layout changes.
- v197: Shared in-arrow 5 sn icons, identical mode icons, stable sentence seeking with stale-time guard and cue-end fallback, direct level controls from word badges. Preserve per-sense grading and image sizes.
- v196: Organize settings with appearance/review/backup shortcuts and collapsible API/diagnostic sections. Inspected all five main menus in a clean browser; syntax checked.
- v195: Consistent incomplete-lesson navigation on home and completion; grouped scrollable lesson settings and sentence translation toggle fix. Syntax checked.
- v194: Fix malformed YouTube state callback that prevented library.js from loading. No data migration.
- v193: Guard the global draw dispatcher when the reader module is unavailable; prevent `rdStop is not defined` from blocking screen rendering. No data migration.
- v192: Fix `lang is not defined` in statistics by using a guarded language resolver with saved-language fallback. No data migration.
- v191: Show the finish action at the final cue in every mode and auto-open completion when YouTube ends; retain next-lesson/course progress sheet. No data migration.
- v190: Add a video lesson completion sheet with listened state, course progress, and next-lesson/course-return actions. No data migration.
- v189: Move the YouTube handoff beside the current cue in sentence mode, compact it in other modes, show cue progress as N/total, and center 5-second back/forward controls in the bottom bar. No data migration.
- v188: Preserve independent sense levels and the weakest-sense overall grade; refresh the active video sentence list after word edits; keep Lexora awake while visible and let the browser release its wake lock when backgrounded. No data migration.
- v187: Release the screen wake lock before handing video playback to YouTube; make Known update every sense and rebuild the active video sentence vocabulary list immediately. No data migration.
- v186: Add a visible YouTube handoff button to video lessons; reuse the existing position/time handoff on return. No data migration.
- v185: Fix low-contrast review card text per active theme while preserving the existing card and image layout. No data migration.
- v184: Use LingQ English/German known-word thresholds and six Beginner–Advanced labels; replace the CEFR level tile with a medal badge. No data migration.
- v183: Render Anki review cards with the active Lexora theme colors instead of a white iframe page. No data migration.
- v182: Move the dictionary label into the brand tagline and add a LingQ-style estimated vocabulary level badge to the home dashboard. No data migration.
- v181: Remove the duplicate dictionary language buttons; use the header EN/DE switch as the single language selector. Keep the Lexora · Kelime Atölyesi brand line. No data migration.
- v180: Auto-generate topic cover art for new lessons, add a home ChatGPT shortcut, and restore previous app screens with browser/phone back. No data migration.
- v179: Keep video time and playback state when switching between page, sentence, and scrolling modes. No data migration.
- v178: Preserve word hints and enrichment on sync conflicts. No data migration.
- v177: Restore completed course cards in the library. No data migration.
- v176: Sort courses, assign categories, and move lessons between courses without losing progress. No data migration.
- v175: Apply course/settings data immediately in sync. No data migration.
- v174: Group playback controls left and mode/tools right, center the rewind numeral, and highlight the selected mode with a distinct icon and color. No data migration.
- v173: Ship fixed-video page mode with spoken-cue auto-follow, centered rewind, and refreshed right-side controls; invalidate the prior app cache. No data migration.
- v172: Fixed video with independently scrolling page mode, spoken-cue auto-follow above controls, and centered rewind/right-side action icons. No data migration.
- v171: Centered rewind numeral, added 0.8x/0.9x speed options, repositioned mode controls, and added page-mode bottom clearance. No data migration.
- v170: Fixed video with independently scrolling transcript, translucent play controls, integrated 5-second rewind, selectable playback speed, updated vocabulary and AI icons. No data migration.
- v169: Correct APPV and service-worker cache version to follow Claude's v168; reader theme color options and smooth word underline are included in the same release. No data migration.
- v168 (Claude): Sync lesson/settings data before word shards and resume auto-sync sooner after errors.
- v167: Consistent EN/DE switcher, tidy backup layout, and last-sync status.
- v166: Full reader theme, fonts, voices, controls, and lesson study actions.
- v155: Horizontal left-brand/right-greeting-and-controls home header.
- v154: Horizontal home header with readable greeting and large left logo.
- v153: Home header cleanup and once-per-local-day Word of the Day review behavior.
- v151: Compact home header and reduced dashboard height while keeping the greeting prominent.
- v147: Home header language/count selector and contextual ChatGPT conversation entry from lessons. Natural cloud TTS remains a separate backend task because API credentials must stay server-side.
- v146: Anki-style Word of the Day reveal with meaning/example, header language switch, continuous reading mode, and selectable device voices.
- v145: Refined Add layout and contrast; kept upload and form behavior.
- v144: Restyled the Add screen actions and file pickers using the Backup screen components.
- (earlier) Lexora premium redesign, icon refresh (PRs #1–#3, up to about v118)

## Notes for other agents
- v310: Retry the premade ElevenLabs voice for every preferred-voice provider failure except rate limiting, and surface a sanitized provider status in the reader instead of a bare 502. Worker deployment is required for the proxy-side fallback. No data migration.
- v309: Allow ElevenLabs lesson generation and local playback when Drive is not configured or temporarily unavailable; mark the audio pending so the next sync uploads it. No data migration.
- v308: Fix ElevenLabs first-play readiness after cue-duration correction; distinguish playback cancellation from natural completion; persist transcript auto-follow; replace the mixed lesson settings list with a context-aware sheet that hides video-only controls for audio lessons. Add audio readiness/cancellation regressions and `docs/LEXORA-KULLANICI-DENEYIMI-RAPORU-v308.md`. No data migration.
- v307: Centralize action icons in `icons.js`; standardize speaker, play/pause, previous/next, repeat, translation, settings, navigation, close and overflow icons across reader, video, Anki, dictionary, study, home and playlist. Remove the sentence-reader exclusion that left speaker emoji rendered differently on devices. No data migration.
- Keep this file updated with the screens you restyle.
