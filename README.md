# Perfect Score — IELTS Vocabulary App

**Master Every Word. Ace Your IELTS.**

A mobile-first React app that helps IELTS students learn vocabulary through flashcards, definitions, synonyms, antonyms, example sentences, and audio pronunciation.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React icons
- **Backend**: Supabase (PostgreSQL + Auth)
- **APIs**: Free Dictionary API (api.dictionaryapi.dev) for definitions and audio — unlimited, no key required

## Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a free project.

2. In the SQL Editor, run the schema:

   - Open `supabase/schema.sql` and execute its contents
   - Then run `supabase/seed.sql` to seed 2000 IELTS words

3. In **Project Settings → API**, copy your:
   - **Project URL**
   - **anon public** key

4. Create a `.env` file in the project root:

   ```
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

5. Enable Email auth in **Authentication → Providers → Email** (usually on by default).
6. If you have existing tables, you may need to run `DROP TABLE IF EXISTS word_stats;` and `DROP TABLE IF EXISTS user_progress;` before running the schema, then run `supabase/schema.sql` again.

## GitHub & Deployment

**Connect to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/zahin5812-prog/perfect-score-ielts.git
git push -u origin main
```

**Preview on GitHub Pages:**
1. Push your code to GitHub.
2. Go to **Settings → Pages** → Source: **GitHub Actions**.
3. Add **Secrets** (Settings → Secrets and variables → Actions): `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Push to `main` to trigger deploy. Live at: `https://zahin5812-prog.github.io/perfect-score-ielts/`

**Deploy to Vercel:** Import the repo at [vercel.com](https://vercel.com) and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables. (Change `base` in `vite.config.js` to `'/'` for Vercel.)

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Features

- **Home**: Stats and quick access to Flashcards and Browse
- **Browse**: Search and filter words by category and difficulty
- **Flashcards**: Interactive flashcard quiz with Dictionary API integration
- **Word Modal**: Full word detail with pronunciation audio
- **Results Screen**: Session summary with score percentage

## Project Structure

```
src/
├── App.jsx
├── lib/
│   ├── supabase.js
│   └── dictionaryApi.js
├── pages/
│   ├── Home.jsx
│   ├── Browse.jsx
│   └── Flashcard.jsx
├── components/
│   ├── Header.jsx
│   ├── Navbar.jsx
│   ├── WordCard.jsx
│   ├── FlashCard.jsx
│   ├── WordModal.jsx
│   ├── AudioButton.jsx
│   └── ResultsScreen.jsx
└── index.css
```

---

*Built for Perfect Score IELTS Academy — helping students achieve their dream band score.*
