# Lok Sewa Computer Engineer Prep

Phone-first study app for the Lok Sewa Aayog Computer Engineer exam (Paper I: 2083/12/03, Paper II: 2083/12/04).
Live: https://aashik81443.github.io/loksewa-mcq/

- Daily notes, 30 MCQs (negative marking −0.2) and a 10-mark written question with answer outline
- OMR-style progress sheet for all 98 study days
- Practice and timed exam modes, retry mistakes across all days
- Guide: exam rules, full syllabus, strategy, GK facts, technical writing, case study, interview
- Works offline after "Save for offline use"; progress is stored on the phone

## Structure

- `web/` — Next.js source (static export)
  - `web/content/` — `index.json`, `guide.json`, `dayNNN.json` (notes, questions, written question)
  - `web/public/data/` — copies of `index.json` and `dayNNN.json` used by the Mistakes page
- Repository root — the built site served by GitHub Pages (generated; do not edit by hand)

## Update or rebuild

```
cd web
npm install
npm run build      # creates web/out
npm run deploy     # copies web/out to the repository root
cd ..
git add -A && git commit -m "Update site" && git push
```

GitHub Pages setting: Deploy from a branch → `main` → `/ (root)`.

## Question format (`web/content/dayNNN.json`)

```json
{ "day": 9, "date": "2026-12-17", "topic": "DBMS: ...",
  "notes": "markdown",
  "questions": [{ "s": "Technical", "q": "Question", "o": ["A","B","C","D"], "a": 2, "e": "Explanation" }],
  "written": { "q": "Written question", "outline": "markdown" } }
```
`a` is the index of the correct option (0 = a … 3 = d).
