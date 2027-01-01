# How to write the cards
Read KURALLAR.md completely (Turkish): it has the rules for choosing words and for every card field. These lines only add the output form.

Input file: first line = language of the words. Then one candidate per line: word, source, number of uses, forms seen (tab separated). Handle EVERY candidate: write a card, or skip it if KURALLAR.md says so.

Output: JSON Lines. Exactly one line per candidate, no other text, no code fence:
{"w":"lantern","card":{"pos":"Noun","cefr":"B1","freq":2,"yds":false,"category":"Ev","hint":"…<b>…</b>…","senses":[{"tr":"fener","en":"lamp, light","def":"a light you can carry","sentence":"Grandpa left a <b>lantern</b> 🏮 burning so we could find our way home.","sentence_tr":"Dedem, evin yolunu bulalım diye bir <b>feneri</b> yanık bıraktı.","image_prompt":"an old lantern glowing on a porch at night"}]}}
{"skip":"Argyll","why":"place name"}

Checked by a program, so follow exactly:
- sentence: 8–14 words; the word appears once, spelled exactly like "w", inside <b></b>, then a space, then 1–3 emoji, then punctuation. If the sentence needs an inflected form, change the sentence, not the form.
- sentence_tr has <b></b> around the Turkish equivalent. hint has <b></b>, at most 160 characters.
- One line = one sense: never join two different meanings or word types in one "tr" (key: "anahtar" and "kilit, çok önemli" are two senses). No semicolons and no mid-line "(sıfat)" notes in "tr".
- en: English word → 1–4 short synonyms, never the word itself. German / Russian / Spanish word → English equivalent, then " · ", then 1–2 synonyms in that language. No explanations, no who/that/which/someone/something, at most 4 words per part.
- def: simple English, at most 12 words.
- No ZWJ emoji, no keycaps. Different senses → different emoji and different tr.
- pos only from the list in KURALLAR.md; cefr A1–C2; freq 1, 2 or 3; yds true/false.

Quality matters more than speed. Before you answer, check each card again: Is the most common meaning first? Is a common meaning missing? Is a meaning invented or rare? Does each tr fit its own sentence word for word? Is the sentence natural to a native speaker? Is the Turkish natural and spelled correctly? Is the hint truly related? If you are not sure of a meaning, leave that meaning out.
- Spanish: w is the infinitive, the singular noun without article, or the masculine singular adjective. forms: "la casa, las casas", "tener – tengo – tuve – tenido", "pequeño, pequeña". Use European Spanish, correct accents, and ¿ ¡ where needed. The sentence must contain exactly the form in w (for verbs use the infinitive after querer, poder, ir a, tener que). Never skip a candidate whose source is kurs-a1.
