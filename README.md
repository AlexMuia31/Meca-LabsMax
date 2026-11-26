# MecaLabs website (Next.js + Material UI)

The MecaLabs homepage, built with a dark/light theme switch, an AI assistant for questions and email drafts, and an instant app/website mockup tool.

## Stack

- Next.js 16 (App Router) and React 19
- Material UI 9 with Emotion (`@mui/material-nextjs` for App Router SSR)
- TypeScript
- Perplexity Sonar API for live AI replies (optional)

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then paste your key (optional)
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Turning on live AI

1. Create a key at https://www.perplexity.ai/account/api
2. Put it in `.env.local`:

```
PERPLEXITY_API_KEY=pplx-...
```

3. Restart the dev server.

The key is only read on the server (`lib/pplx.ts` is `server-only`), so it never reaches the browser. API usage is billed to your Perplexity account.

Without a key, everything still works: the assistant answers common questions from `lib/assistant.ts`, walks visitors through a step-by-step email draft, and the mockup tool uses built-in templates from `lib/mockup.ts`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import it at https://vercel.com/new (the framework is detected automatically).
3. Under Settings > Environment Variables, add `PERPLEXITY_API_KEY`.
4. Deploy, then point meca-labs.com at the project under Settings > Domains.

## Dark and light mode

The site opens in dark mode. The toggle in the header switches themes, and the visitor's choice is remembered between visits. A small script runs before the page appears, so there is no flash of the wrong theme. Colors for both modes live in `app/theme.ts`.

## File map

```
app/
  layout.tsx          MUI providers, theme script, fonts, metadata
  page.tsx            Assembles the homepage sections
  theme.ts            Colors, typography, component styles (dark + light)
  globals.css         Scroll reveal and focus styles
  icon.svg            Favicon (the M mark)
  api/assistant/      POST: chat replies and email drafts
  api/mockup/         POST: mockup spec from a text idea
components/
  Header, Footer, ThemeToggle, Logo
  Hero, Work, Services, Sections (Process, Team, Quote, Models)
  MockupTool          Idea -> phone or browser mockup
  Faq, Contact        FAQ accordion and project form
  Assistant           Floating chat with email drafting
lib/
  pplx.ts             Perplexity API client + prompts (server only)
  assistant.ts        Offline answers and email template
  mockup.ts           Mockup templates and validation
  faq.ts              FAQ text, budgets, contact email
public/assets/        Images
```

## Before going live

- The contact form does not send yet. It shows a success message only. Connect it to email (Resend, Postmark), a CRM (HubSpot) or a form service in `components/Contact.tsx`.
- Replace the placeholder content: case study numbers, the client quote, team details, the "Now booking" note, and the Calendly or booking link for "Book a call".
- The photos in `public/assets` are AI-generated placeholders. Swap in real project screenshots and team photos when you have them.
