# PersonaAI — AI Personality Ecosystem

A dark-themed, multi-page personality/self-discovery platform built to match
your mockup: landing page, dashboard, MBTI test flow, AI personality report,
career recommendations, love compatibility, growth tracker, community,
AI coach chat, personality timeline, and an admin dashboard.

Everything is wired with realistic **mock data** (`lib/mock-data.ts`) so the
whole app is clickable end-to-end right now. Swap the mock data for real
Supabase queries when you're ready — the component structure is already
split so that's a drop-in job, not a rewrite.

## Tech stack (free tier, matches your JuloVe / Museum of Us stack)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router, TypeScript) | Free, same stack as JuloVe, great Vercel DX |
| Styling | **Tailwind CSS v4** | Fast to theme, matches your design tokens directly |
| Icons | **lucide-react** | Free, matches the icon style in your mockup |
| Charts | **Recharts** | Free, used for the radar chart (personality) and donut chart (admin) |
| Fonts | **Sora** (display) + **Inter** (body) via Google Fonts `@import` | Avoids the `next/font/google` sandbox build issue you hit on Museum of Us — loaded via CSS instead |
| Auth + DB (next step) | **Supabase** (free tier) | Same as JuloVe: Postgres + RLS + Auth + Realtime, no separate backend needed |
| Hosting | **Vercel** (free tier) | One-command deploy, works natively with Next.js |

This gives you a $0/month stack capable of scaling to a real product later —
no separate backend server to run or pay for.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  page.tsx                 → Landing page
  (app)/                    → Shared shell (sidebar + topbar) for all logged-in pages
    layout.tsx
    dashboard/page.tsx      → Dashboard (overview, quick actions, progress)
    test/page.tsx           → MBTI Test (interactive, 60 questions)
    result/page.tsx         → Result overview after finishing the test
    personality/page.tsx    → Full AI Personality Report (tabs: Overview/Strength/Weakness/EQ)
    career/page.tsx         → Career recommendations
    compatibility/page.tsx  → Love/relationship compatibility
    growth/page.tsx         → Growth journey (goals, habits, weekly tracker)
    community/page.tsx      → Community forum feed
    coach/page.tsx          → AI Coach chat
    timeline/page.tsx       → Personality timeline
    content/page.tsx        → Content & Fun (famous people, book/movie/playlist matches)
    admin/page.tsx          → Admin dashboard (stats, MBTI distribution, top countries)
components/
  Sidebar.tsx, Topbar.tsx, Logo.tsx, ui.tsx (ProgressBar, StatCard, TraitBar, Pill)
lib/
  mock-data.ts              → All mock data — replace with Supabase queries later
```

## Design system

All colors/fonts are defined as CSS variables in `app/globals.css`, matching
your mockup's category colors:

- Self Discovery — violet `#7c5cf0`
- Career — blue `#3b82f6`
- Relationship — pink `#ec4899`
- Growth System — teal/green `#14b88a`
- Community — gold `#c9932f`
- Content & Fun — indigo `#6d5ce8`
- Brand gradient (buttons, highlights) — purple → pink

Change any of these in one place (`:root` in `globals.css`) to re-theme the
whole app.

## What's mocked vs. real

- **Real:** all routing, layout, responsive design, MBTI test flow (client-side
  state), AI Coach chat UI (local echo responses), tab switching, charts.
- **Mocked (swap for Supabase later):** user data, MBTI question bank (only 3
  sample questions cycle to fill 60), career matches, compatibility score,
  community posts, admin analytics.

## Suggested next steps

1. **Auth** — add Supabase Auth (email/Google) on `/` login and gate the
   `(app)` route group with a middleware check, same pattern as JuloVe.
2. **Real MBTI engine** — replace `mbtiQuestions` with a full 60-question
   bank in Supabase, score answers into the 4 dichotomies server-side.
3. **AI analysis** — call the Anthropic API (or OpenAI) from an API route to
   generate the "AI Summary" / strengths / weaknesses / career matches from
   the test results instead of static mock text.
4. **Admin auth** — restrict `/admin` to an `is_admin` flag in your `users`
   table (RLS policy), currently it's open to anyone with the link.

## Deploy

Push to GitHub, import into Vercel, done — same flow as JuloVe and The
Museum of Us.
