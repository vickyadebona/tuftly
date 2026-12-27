# tuftly

(Product name is always lowercase. It comes from the little tuft on top of Bobbin's head. The companion bird is Bobbin. Earlier names dropped: "Pip" (`pip install`), "fledge" (an existing interview-prep startup with the same name). Not yet trademark-cleared; the preferred short URL idea is tuft.ly.)

A free-first, gentle practice space for web developer interviews run by AI voice agents (voice practice reads fixed questions aloud; no AI interviewer yet): short lessons, game-like drills, and a friendly AI interviewer that gives forward-looking feedback.

## Decisions so far
- **Audience:** all levels, including people returning after time away. Starts with JavaScript, then TypeScript; backend and system design later.
- **Freemium, free-first.** AI interviews are capped at **2 per day** (`src/lib/config.ts`).
- **One companion character** for v1: **Bobbin, a little round bird** (hatch, grow, fledge as skills level up). Bobbin is **pixel art only** (decided): AI-generated with Canva from one approved concept, saved as 200×200 transparent WebPs in `public/bobbin/pixel/<season>/<mood>.webp`; sparkly eyes are the default. The earlier smooth SVG and code-generated sprite versions were removed. AI concept art lives in `design/`. Logo exploration is at `/logo`. **Seasonal outfits** follow the device date (`src/lib/season.ts`; winter scarf Dec–Feb, autumn beret Sep–Nov, spring flower crown, summer sun hat, autumn beret; `HEMISPHERE` and `SEASON_OVERRIDE` in config), previewed at `/seasons`. Every season has all 9 pixel-art expressions (the wink is drawn from the others by `scripts/make-wink.mjs`), plus a sipping pose for the tea break made by `scripts/make-sip.mjs` and a talking pose for spoken worked examples made by `scripts/make-talk.mjs` (`public/bobbin/pixel/<season>/`). No picking or customization yet. Before launch: get a trademark attorney to check "tuftly" (nearby TUFT/TUFTCON filings exist) and "Bobbin", and register the domain (tuftly.app / .io / .dev looked free; tuft.ly is a risky `.ly` domain, best used only as a redirect) and handles.
- **No leaderboards.** Streaks count practiced days: one practice answer, interview answer or finished lesson (tea breaks don't count). Up to two rest days and one grace day a week keep them going (`src/lib/streak.ts`).
- **Feedback:** scores per topic plus targeted drills. No replay of weak moments.
- **Scoring is rubric-based**, not free-form LLM judgment, so it stays honest and cheaper.
- **Out of scope:** anything that helps hide AI use during a live interview.

## UI (layout A, "Quest Map")
Built from the Figma file "tuftly: layout explorations" (layout A). Pixel look: Pixelify Sans headings, Nunito body, 3px brown outlines with hard shadows, palette tokens in `src/app/globals.css`.
- `/` landing page (`src/components/Landing.tsx`)
- `/home` quest map: lessons as a path, today's quests, week strip (`QuestHome.tsx`)
- `/streak` calendar with current and longest streak, rest days and whether the week starts Sunday or Monday (`StreakCalendar.tsx`)
- `/review` practice, `/lessons/[id]` lesson flow (restyled)
- `/interview` practice round: questions come from the drill bank and you check off key points yourself. Includes a tea break, pressure levels, a round map and a way to leave, which ends the round. Voice practice ("Your story", `VoicePractice.tsx`): Bobbin reads the instructions and questions out loud (Amazon Polly's "Justin", recorded ahead of time and added with `scripts/add-voice.mjs`; the browser's voice is the backup) and the browser turns answers into text; Coach Me also allows typing, Full interview is spoken only; follow-ups are fixed, you check key points yourself, and transcripts stay on the device (2 a day, 7 minutes of answering). The AI interviewer and real scoring are not built yet.
- Not built from the design: XP, levels, gems and the closet (the data model has none of them), and mobile-specific layouts beyond basic stacking.

## How learning is designed to stick
Based on the Dunlosky et al. (2013) review of study techniques, which rated practice testing and distributed practice highest, plus worked-example research.
- **Guess first** (lesson step 1): predicting before seeing the answer. Errors are framed as normal.
- **Worked example, then a faded "your turn"**: novices learn better from studied examples than from cold problems.
- **Retrieval practice**: drills make you answer from memory, and "say why" is optional but encouraged.
- **Spaced repetition** (`src/lib/scheduler.ts`): Leitner boxes with expanding gaps (1, 2, 4, 8, 16, 32, 64 days). "Not yet" resets to box 0 and re-queues once in the session.
- **Interleaving** (`src/lib/queue.ts`): practice sessions mix topics instead of blocking them.
- **Honest self-assessment**: a rubric of key points the learner checks off, instead of an AI that might be wrong.
- Known gaps: evidence for these techniques in beginner programmers is thinner than in general education research. The scheduler is simple (FSRS could replace it later).

## Content workflow
Lessons and drills in `src/content/` are AI-drafted and human-reviewed. The first 3 lessons and 9 drills were reviewed and marked `reviewed: true`. New AI-drafted content starts with `reviewed: false`. Drafts are visible in development only; set `reviewed: true` after you check every claim and the production build will include them.

## Stack
Next.js + TypeScript + Tailwind, Supabase (auth + progress sync, already active), Claude API (later), in-browser sandboxed code execution (later). Needs Node 22 (`nvm use`).

## Run
```bash
nvm use
npm run dev
```

## Component docs (Storybook)

A reference for the colors, type, pixel-art pieces and screens. Run it with `npm run storybook` (http://localhost:6006); `npm run build-storybook` makes a static site in `storybook-static/` (git-ignored).

- Stories live next to their component as `ComponentName.stories.tsx`. Foundations (palette, type, boxes and buttons) are in `src/stories/`.
- Screens read progress, the profile and the pitch from `localStorage`. A story sets them with `parameters: { tuftly: { account, progress, pitch } }`; sample states are in `src/stories/seeds.ts`. Anything not given is cleared, so every story starts clean.
- Like the live site, a static build hides lessons and drills marked `reviewed: false`. The dev server shows everything.
- Tailwind runs through Turbopack in the app, so Storybook uses the Vite plugin (`@tailwindcss/vite`) against the same `src/app/globals.css`.

## Accounts and saved progress (Supabase)
Everything works on this device without signing in. With Supabase (already set up for production), people can sign in with an emailed link (no passwords) and their progress follows them across devices. The app stays local-first: it reads and writes this device, then merges with the saved copy and syncs a moment later (`src/lib/merge.ts` has the rules and tests). What one account leaves on a shared device is never merged into another (`src/lib/owner.ts`).
1. Create a project at supabase.com (or reuse the existing one).
2. SQL editor: run the files in `supabase/migrations/` in order (`user_data`, with row level security so people only see their own row, plus a tiny `heartbeat` table for the keep-alive workflow).
3. Authentication > URL Configuration: set the Site URL to `https://www.tuftly.app` and add redirect URLs `http://localhost:3000/**`, `https://www.tuftly.app/auth/callback` and, so preview links can sign in, `https://tuftly-*-terra-scape.vercel.app/**`.
4. Copy `.env.local.example` to `.env.local` and fill in the project URL and publishable key (Project Settings > API). Add the same two variables in Vercel.
5. Restart the dev server.
The built-in email sender only mails addresses on the project's own team, a couple per hour, so add custom SMTP before anyone else signs in.
Google sign-in (optional): in Google Cloud, create an OAuth client of type "Web application" with the authorized redirect URI `https://<project-ref>.supabase.co/auth/v1/callback`, then paste its client ID and secret into Supabase under Authentication > Sign In / Providers > Google. The button appears by itself once the provider is on.
Shared gaps (switched off, `SHARE_GAPS` in `src/lib/config.ts`): after "Almost", learners will be able to choose to share what's still fuzzy. Rows land in `lesson_feedback` (Table Editor), hold no account details, and should be deleted after 12 months (the SQL is at the top of `supabase/pending/0003_lesson_feedback.sql`). Before turning it on, publish the privacy page describing it and move that file into `supabase/migrations/`.
Next: a server-side counter for the 2 interviews a day cap.

## Deploy
The GitHub repo is `vickyadebona/tuftly` (public) and Vercel builds it at [www.tuftly.app](https://www.tuftly.app). Pushes to `main` go live; other branches get preview links. Node 22 is pinned in `package.json`.

## Milestones
1. Foundation (this scaffold) 2. Content pipeline 3. Lessons + drills + streaks 4. Skill map + optional placement quiz 5. Text AI interview 6. Voice mode 7. Later: backend, system design, human-interview prep
