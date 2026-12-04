# STATOZ French + Italian translation guide

Audience: Scottish secondary pupils aged 14-18 (D&T subjects: Graphic Communication, Design & Manufacture, Engineering Science, Practical Metalworking, Practical Woodworking). Many are learners of French or Italian as a school subject or speak it at home. Language must be SIMPLE, short sentences, everyday words where possible, but the TERM itself must be the standard technical word used in French / Italian technical education and industry.

## Input
`/home/claude/build/frit_src/bNN.json`: list of objects
- `k` key "Subject|English term" (copy it unchanged)
- `term` the English term
- `s` English simple meaning
- `e` English "In everyday English: ..." note (may be empty)
- `x` English example sentence (may be empty)
- `es_ref` the Spanish term already chosen (a hint only; do not copy Spanish, choose the proper French/Italian term)

## Output (one file per language)
`/home/claude/build/tr_fr/bNN.json` and `/home/claude/build/tr_it/bNN.json`, a JSON list, same order, one object per input:

```
{"k": "<same key>", "fr": {"t": "...", "s": "...", "e": "...", "x": "..."}}
```
(use key `"it"` in the Italian file). Valid UTF-8 JSON, use real accented letters, escape quotes properly. Omit `e` / `x` only if the English input field is empty.

## Rules
1. `t` = the term. Natural technical term in that language (e.g. chanfrein / smusso, perçage / foratura, tolérance / tolleranza). If the English word is normally used as-is in that field (CAD, PDF, LED, MIG, GIF, brand names), keep it. Capitalise only the first letter unless it is a proper noun/acronym. Do NOT add the English term in brackets (the app adds it).
2. `s` = the meaning, same meaning as the English, simple words, same number of sentences as the English. Do not add facts or extra detail. Do not define using the word being defined. Impersonal / neutral style (no tu/vous forms needed; if an instruction is unavoidable use the vous form in French and the tu form in Italian... prefer impersonal wording).
3. `e` = the everyday-English note. It compares the technical meaning with a common ENGLISH word, so keep the English word(s) in French quotation marks « » (French) or «...» (Italian) exactly as in English and translate the explanation. Start with "En anglais courant : " (French) / "In inglese comune: " (Italian) in place of "In everyday English: ".
4. `x` = the example sentence, translated naturally, same content, same technical term as in `t` (consistent).
5. Metric units and £ stay as in the source. Keep numbers. Keep abbreviations.
6. Be consistent: the same English word must get the same translation across all the terms in your batch (check your own earlier entries).
7. Accuracy over fluency: if unsure of the standard technical term, choose the most widely used one in French (France) / Italian (Italy) workshops and drawing offices.
8. Do not run the build, do not touch any other file, do not read other files except the input and (for style only) `/home/claude/build/tr_es/bNN.json`.
9. Work through ALL entries of your batch. When finished, verify with a short python check that each output file loads as JSON, has the same number of entries and the same keys in the same order as the input, and that every entry has non-empty `t` and `s`. Then reply with one line: batch, entries count, any terms you were unsure about (max 10, names only).
