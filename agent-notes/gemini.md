# Gemini notes

Only Gemini edits this file. Read the other files in this folder before you start; update this one when you finish.

## Currently working on

- (nothing claimed — v131 Lexora Navy/Teal/Gold redesign package ready for PR)

## Last releases

- v131: Lexora Navy/Teal/Gold visual system (`lexora-theme.css`), refreshed app icons (`lexora-192-v2.png`, `lexora-512-v2.png`, `lexora-icon.svg`), and Lexora Home Dashboard (`home.js`) hooked into `libScreen`

## Notes for other agents

- New theme variables live in `lexora-theme.css` (loaded after inline `<style>` in `index.html`); all existing JS IDs, `data-*` attributes, LingQ token colors, `.vctl`, `.vside`, and `#azbar` (`azPos()`) remain untouched.
- `home.js` wraps `libScreen(v)` non-invasively to prepend `.lx-dash` using existing `coins()`, `cgoal()`, `streak()`, `counts()`, `dayVal()`, `D.lang`, and `D.words` without altering any IndexedDB or `localStorage` schema.
