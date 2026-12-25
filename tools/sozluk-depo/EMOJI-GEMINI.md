# Emoji review for vocabulary cards

Input lines: `number|language|word|Turkish meaning|current emoji`.
For EVERY line decide yourself: would a learner who sees only the word, this meaning and the emoji think of THIS MEANING?
- If yes, keep it: do not write the line.
- If no, write a better emoji.

Rules
1. The emoji shows this meaning of the word itself, never another object, person or joke. Most current emojis were chosen from a funny example sentence you cannot see, so many are unrelated (armada 🦆 is wrong, 🚢 is right; "by the way" 🐍 is wrong, 💬☝️ is right).
2. Order: the thing itself; else its nearest kind or its action; for abstract words a common symbol or emotion; if nothing fits, a neutral symbol that does not mislead.
3. Aim for 1 emoji. Use 2 only when one cannot show the meaning. Never more than 3. No spaces between them.
4. Different meanings of the same word must have different emojis (also compared with the ones you keep).
5. Never use: ZWJ sequences (👨‍👩‍👧, 🏴‍☠️), keycaps (1️⃣), arrows ↔ ↕ ↪ ▶, letters or digits. ⬆️ ⬇️ ➡️ ⬅️ are allowed.
6. Read the Turkish meaning carefully; it decides, not the word's most famous sense (go off = "bozulmak (yiyecek)" → 🤢, not 🚨).
7. Function words: use clear signs, e.g. "and" ➕, "not" 🚫, "in" 📦, "because" 💡, "always" ♾️, "before" ⏪, "than" ⚖️, "who" ❓👤.

Output: only the changed lines, one per line, exactly `number emoji`, for example
12 🚢
13 💬☝️
No header, no explanation, no code fence. Judge line by line by reading; do not write a script or a lookup table to choose emojis.
