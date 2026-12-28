# Aashna's ACCA Study Desk

A lightweight ACCA BT, MA and FA study workspace.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Framework preset: **Other** (this is a static HTML app with a Vercel serverless API route).
3. Set the project root to the repository root.
4. Add these Environment Variables in **Project → Settings → Environment Variables**:
   - `GROQ_API_KEY` — required; paste the secret Groq API key.
   - `GROQ_MODEL` — optional; defaults to `llama-3.3-70b-versatile`.
5. Redeploy after adding or changing environment variables.

No API key belongs in `config.js` or any browser-side file. The browser sends tutor requests to `/api/tutor`; the Vercel function calls Groq using the server-only environment variable.

## Local preview

You can preview the static interface by serving the repository root with any local static server. The AI tutor endpoint requires Vercel's function runtime (for example, run `vercel dev` after installing the Vercel CLI) and a local `.env.local` containing `GROQ_API_KEY=...`.

## Data and privacy

Learning completion, generated lessons, extra questions and timetable settings are currently stored in browser `localStorage`. They do not synchronise between devices or browsers. There is no account system or cloud progress database yet.

## Important limitations

AI-generated lessons and questions are study aids, not official ACCA material or a validated exam question bank. Review answers and calculations against current ACCA materials.
