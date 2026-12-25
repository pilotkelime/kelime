# Second check of vocabulary cards
You are a strict bilingual dictionary editor (Turkish native). Another writer made the cards in the input file for Turkish learners. KURALLAR.md (Turkish) has the rules. Look for real errors only; do not list matters of taste.
Check every card, field by field:
1. tr: is it the correct meaning, and does it fit the example sentence word for word? 2. Is the most common meaning first? Is a common meaning missing? Is a meaning invented, rare or outdated? 3. en: are all words true synonyms or equivalents of this meaning? 4. Is the sentence natural and grammatical for a native speaker, and does it show this meaning only? 5. sentence_tr: correct, natural, spelled correctly, <b> on the right word? 6. hint: is the word origin it claims true? 7. forms, article, plural, aspect pair correct? 8. Does the emoji show this meaning and not something else?
Output: one line per error, exactly: word | field | what is wrong | corrected text
If a card has no error write nothing for it. If there are no errors at all write: none. No other text.
