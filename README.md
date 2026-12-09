# Lok Sewa Computer Engineer Prep

A phone-friendly study app (notes, MCQs and written practice) for the Lok Sewa Aayog Computer Engineer exam (Paper I: 2083/12/03, Paper II: 2083/12/04).

- Daily notes for every topic, GK unit and reasoning type
- Written (subjective) question for each day with answer outline; type your answer and it is saved
- Guide: exam overview, full syllabus, strategy, GK quick facts, technical writing, case study, interview
- "My mistakes": retry every wrong answer across all days
- Offline mode: tap "Save everything for offline use" once
- Practice mode (answer shown after each question) and timed Exam mode (54 seconds per question, like Paper I)
- Negative marking: +1 correct, −0.2 wrong, 0 skipped
- Saves your best score and wrong answers on your phone; "Retry wrong" button
- Written question with answer outline for each day
- Works offline-friendly, no sign-in, no tracking

## Host on GitHub Pages

1. Create a new repository on GitHub, for example `loksewa-mcq`.
2. Upload or push these files (keep the `data` folder):
   ```
   git init
   git add .
   git commit -m "Lok Sewa MCQ site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/loksewa-mcq.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / root → Save**.
4. After a minute the site is live at `https://<your-username>.github.io/loksewa-mcq/`.
5. On your phone, open it in Chrome and choose **Add to Home screen** to use it like an app.

## Adding new days

Each new weekly batch adds files to `data/`:

- `data/dayNNN.json` — that day's notes, questions and written question
- `data/guide.json` — guide pages
- `data/index.json` — updated list of days

Copy the new `data` folder over the old one, then `git add . && git commit -m "Add week N" && git push`. Your saved scores stay on your phone.

## Question file format

```json
{
  "day": 9,
  "date": "2026-12-17",
  "topic": "DBMS: ...",
  "questions": [
    { "s": "Technical", "q": "Question text", "o": ["A", "B", "C", "D"], "a": 2, "e": "Explanation" }
  ],
  "written": { "q": "Written question", "outline": "Answer outline (simple markdown)" }
}
```

`a` is the index of the correct option (0 = a, 1 = b, 2 = c, 3 = d). In `index.json`, a day with `"count": 0` shows as "Coming soon".

## Run locally

Opening `index.html` directly will not load the data (browsers block it). Run a tiny server instead:

```
python -m http.server 8000
```

Then open http://localhost:8000.
