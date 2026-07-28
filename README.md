# Ashutosh Johri — Portfolio (Next.js + TypeScript)

## Setup

```bash
npm install
cp .env.example .env.local   # then paste your real ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000

## Deploying (Vercel)

1. Push this folder to a GitHub repo
2. Import into Vercel
3. In **Project Settings → Environment Variables**, add `ANTHROPIC_API_KEY` with your real key
4. Deploy

## What's new in this pass

- **Dark/light theme toggle** — top-right of nav, persists via localStorage. All colors are
  CSS variables (`app/globals.css`), so adding a third theme later is just another
  `[data-theme="..."]` block.
- **Section numbering removed** from About/Stack/Projects — only Experience keeps it, since
  that's the one section that's genuinely chronological.
- **Framer Motion** replaces the old CSS-only animations — the hero diff terminal now
  re-plays when scrolled into view, and every section fades in on scroll (`components/Reveal.tsx`).
- **"Currently exploring" section** — surfaces the AI engineering direction (LangChain, RAG,
  Groq/Anthropic API work) instead of only showing shipped work.
- **Case study depth** — CodeHarbor's card now has a "Read case study" link opening a
  Problem → Approach → Result breakdown (`lib/data.ts` → `caseStudy` field). Add this field
  to any other project to get the same treatment for free.
- **Testimonials section** — placeholder structure in `components/Testimonials.tsx`. Replace
  the two placeholder entries with real quotes (LinkedIn recommendations work well) or
  delete the section if you don't have any yet.
- **Personal touch line** in About (cricket, wrestling, singing) — small, not overdone.
- **SEO**: JSON-LD `Person` schema in `app/layout.tsx`, plus `app/robots.ts` and
  `app/sitemap.ts` using Next.js's built-in file conventions.
- **Vercel Analytics** wired into `app/layout.tsx` — shows up automatically once deployed
  on Vercel, no extra config needed.
- **Chatbot rate limiting** — `app/api/chat/route.ts` now limits each IP to 10 messages/minute
  in-memory. Fine for moderate traffic; for real production scale (multiple serverless
  instances), swap it for `@upstash/ratelimit` (Redis-backed, a few lines to wire up).

## How the chatbot works

```
Browser (Chatbot.tsx)
   → POST /api/chat   (Next.js Route Handler, runs on the server)
      → Anthropic API (api.anthropic.com/v1/messages)
```

The API key lives only in `.env.local` / Vercel's environment variables — it never reaches
the browser. `app/api/chat/route.ts` reads `process.env.ANTHROPIC_API_KEY`, checks the
rate limit, calls Anthropic with a system prompt containing Ashutosh's resume facts, and
returns just the reply text to the client.

## Adding real project screenshots

Two project cards (`fastapi-project`, `netflix-clone` in `lib/data.ts`) are wired up to show
a screenshot with a click-to-enlarge modal. To make them live:

1. Drop screenshots into `public/projects/` — e.g. `fastapi-project.png`, `netflix-clone.png`
2. Update `githubUrl` / `liveUrl` in `lib/data.ts` with your real links

## Editing content

All copy (stack, experience, projects, exploring, testimonials) lives in `lib/data.ts` and
each component's own file as typed data — no need to touch layout code to update text, add
a job, or add a project.

## Project structure

```
app/
  layout.tsx        — fonts, metadata, JSON-LD, analytics
  page.tsx           — assembles all sections
  globals.css        — theme tokens (dark + light), animations
  robots.ts          — robots.txt via file convention
  sitemap.ts         — sitemap.xml via file convention
  api/chat/route.ts  — chatbot backend proxy + rate limiting
components/
  Nav, ThemeToggle, Hero, Reveal, About, Stack, Experience,
  Exploring, Projects, ProjectCard, ProjectModal, Testimonials,
  Contact, Chatbot
lib/
  data.ts            — all typed content
```

## Still worth doing (not yet built)

- Real headshot/avatar somewhere in the hero or about section
- Real numbers for CodeHarbor / GCU HALO impact metrics, once you have them
- Real testimonial quotes
- Swap in-memory rate limit for Upstash before expecting real traffic
