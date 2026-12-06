# ChatGPT/Codex notes

Only ChatGPT/Codex edits this file. Read the other files in this folder before you start; update this one when you finish.

## Currently working on
- v169: Correct the reader update release number after it collided with Claude's v168. Preserve Claude's v168 sync improvements and publish the combined app as v169. Files: `index.html`, `sw.js`.

## Last releases
- v169 (in progress): Correct APPV and service-worker cache version to follow Claude's v168; reader theme color options and smooth word underline are included in the same release. No data migration.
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
- Keep this file updated with the screens you restyle.
