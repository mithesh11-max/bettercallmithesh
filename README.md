# Mithesh Priyan M — Portfolio

Editorial, motion-led portfolio for **Mithesh Priyan M**, independent creative web developer based in Bengaluru, India.

Built with **React 19 + Vite 6 + TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP ScrollTrigger** and **lucide-react**. Warm paper-and-ink art direction with a vermilion accent, Satoshi display typography, Instrument Serif italic accents, Inter body copy and JetBrains Mono metadata.

---

## Quick start

```bash
npm install
npm run dev       # local dev server (Vite)
npm run build     # tsc -b && vite build → dist/
npm run preview   # preview the production build
```

> On Windows PowerShell where `npm` may be blocked by the execution policy, use `npm.cmd run build` etc.

---

## Structure

```
index.html                      Fonts, meta/OG tags, JSON-LD, favicon, noscript
public/assets/
  portrait.jpg                  About portrait (genuine photo)
  work/01-rs-precision-shafts.jpg
  work/02-nayak-associates.jpg
  work/03-imitation.jpg
  work/04-my-smile-care.jpg
  work/05-in-design-fabrics.jpg
  work/06-home-studios.jpg      Genuine screenshots of shipped client platforms
netlify/functions/chat.mjs      Server-side AMEXO AI endpoint (SSE)
netlify.toml                    Netlify build, publish & cache headers
src/
  App.tsx                       Composition, preloader gating, skip link, MotionConfig
  index.css                     Tailwind v4 @theme tokens, custom utilities, reduced-motion rules
  lib/motion.ts                 Shared easings, springs and variants
  data/
    portfolioData.ts            Contact routing, nav, projects, services, process, pricing
    amexoKnowledge.ts           AMEXO starter prompts & portfolio fallback matcher
  components/
    Preloader · Navbar · Hero · HeroSculpture · About · Work · Capabilities
    Process · Pricing · AmexoSection · AmexoChat · AmexoLauncher · MarkdownMessage · Connect · Footer
    SplitReveal · ScrollWords · RevealImage · MagneticButton · CustomCursor
    SectionLabel · RotatingBadge · Asterisk
```

---

## Page composition

| # | Section | Tone | Highlights |
|---|---------|------|------------|
| — | Preloader | Paper | Masked name reveal, real load/font readiness, clip-path curtain lift (skipped under reduced motion) |
| 00 | Hero | Paper | Pointer-reactive orbital canvas sculpture, oversized masked headline, ticker seam |
| 01 | About | Paper | `ScrollWords` statement, metadata ledger, sticky parallax portrait, rotating badge |
| 02 | Work | Ink | Six-project editorial index, alternating layouts, cinematic image reveals, real destination links |
| 03 | Capabilities | Paper | Six interactive discipline rows + desktop sticky "specimen" preview panel |
| 04 | Process | Ink | GSAP ScrollTrigger drawn progress line (horizontal on desktop, vertical on mobile) with live current-stage readout |
| 05 | Pricing | Paper | Three packages, count-up INR pricing, WhatsApp CTAs with prefilled package message |
| 06 | AMEXO | Ink | General-purpose AI chat with streamed Markdown answers, plus a floating bottom-right launcher |
| 07 | Contact | Ink | Email copy micro-interaction, phone, WhatsApp, live IST clock, next-step card |
| — | Footer | Ink | Section/direct link grids, giant masked wordmark, back-to-top |

`App` applies adaptive navigation theming via `data-nav-theme` sections, a full-screen mobile/tablet menu (scroll lock, `inert` background, Escape close, focus restore), and `MotionConfig reducedMotion="user"`.

---

## Project links & real assets

All project previews are real captures of the shipped work. Links live in `PROJECTS` inside `src/data/portfolioData.ts`:

- **RS Precision Shafts** → `https://www.rsprecisionshafts.in/`
- **Imitation Tattoo Studio** → `https://imitation1.netlify.app/`
- **iSmile Dental Care** → `https://mysmilecare1.netlify.app/`
- **IN DESIGN Fabrics** → `https://www.indesignfabrics.com/` — labelled **Archived build**; the domain currently resolves to a parked page, so the verified earlier capture is retained.
- **Home Studios** → `https://homestudios.vercel.app/`
- **Nayak Associates** — a private client build with **no public URL**. It is presented as a case study; the only action is a WhatsApp link to request a case-study walkthrough. Never attach an invented destination to it.

---

## AMEXO assistant

AMEXO appears twice — inline in the `#amexo` section and as a floating launcher — and both share one conversation store (`src/components/AmexoChat.tsx`), so messages stay in sync. The launcher hides while the inline section is on screen and returns afterwards.

AMEXO is a general-purpose AI assistant chat, not a portfolio FAQ. Answers are grounded on Mithesh's verified facts when the conversation is about him, and otherwise it behaves like a regular top-tier chat model — science, code, writing, maths, planning and everyday questions.

- **Streaming:** the chat POSTs the conversation to `/api/chat` and renders Server-Sent Events (`delta`, `search`, `sources`, `done`, `error`) streamed by `netlify/functions/chat.mjs` in production (Netlify Function) and locally through the same handler wired into Vite's dev and preview servers (`vite.config.ts`).
- **Rich output:** replies render through a small dependency-free React Markdown renderer (`src/components/MarkdownMessage.tsx`) — headings, lists, tables, blockquotes, inline formatting, safe links and fenced code blocks with a copy button. No raw HTML is ever injected.
- **Features:** auto-growing composer (Enter sends, Shift+Enter adds a line), stop generation, reset, copy response, code-block copy, web source chips (when the provider returns them), related prompts, starter suggestions, and Ctrl/Cmd + K to jump to the section input.
- **Fallback:** if every model provider is unreachable, portfolio questions are still answered from the verified knowledge base in `src/data/amexoKnowledge.ts`; anything else gets a clear "couldn't reach the backend" reply.
- **Privacy:** **no API keys or provider credentials are ever placed in client code.** Keys live only in server-side environment variables.

### Model providers

`netlify/functions/chat.mjs` is a multi-provider gateway. Keyed providers are tried first in this order — OpenAI, Anthropic, Google Gemini — followed by an automatic keyless fallback pool (Kilo Gateway, OVHcloud AI Endpoints, Free.ai, Pollinations) so the assistant is intelligent out of the box even before any key is configured. Conversations are sanitised (roles merged, leading assistant greetings dropped, history capped at 30 messages / ~28k characters).

Set any of these in Netlify → Site settings → Environment variables (or in a local `.env` file — Vite copies non-`VITE_` variables to the server handler only), then redeploy/restart:

| Variable | Effect |
|---|---|
| `OPENAI_API_KEY` | Use OpenAI first (`OPENAI_MODEL`, default `gpt-5.4`) |
| `ANTHROPIC_API_KEY` | Use Anthropic first (`ANTHROPIC_MODEL`, default `claude-sonnet-5`); supports optional server-side web search |
| `GEMINI_API_KEY` / `GOOGLE_API_KEY` | Use Google Gemini first (`GEMINI_MODEL`, default `gemini-2.5-flash`) via its OpenAI-compatible endpoint |
| `PROVIDER` | optional — `openai`, `anthropic` or `gemini` to prefer one when several keys exist |
| `OPENAI_BASE_URL` | optional — point the OpenAI slot at any OpenAI-compatible gateway |
| `ENABLE_WEB_SEARCH` | optional — `false` disables Anthropic web search and its per-search cost |
| `ENABLE_KEYLESS_FALLBACK` | optional — `false` disables the keyless provider pool entirely |
| `KILO_MODELS` / `OVH_MODELS` / `FREEAI_MODELS` | optional comma-separated model lists overriding the keyless rotation |
| `KILO_API_KEY` / `OVH_API_KEY` / `FREEAI_API_KEY` / `POLLINATIONS_API_KEY` / `POLLINATIONS_MODEL` | optional — customise or authenticate the keyless lanes |
| `AMEXO_MAX_TOKENS` | optional — max output tokens (default `4096`) |

Notes:

- With at least one provider key configured, answers come from that provider's frontier model with normal production reliability.
- Without any key, requests are routed to the keyless third-party lanes — Kilo Gateway (free frontier models, 200 requests/hour per IP), OVHcloud AI Endpoints (2 requests/minute per IP per model), Free.ai (small daily cap) and Pollinations (one reply per 45 seconds) — interleaved so one lane's rate limit fails over to the next. They are real LLMs with no account needed, but **rate limits are per IP and best-effort**; prompts sent on those lanes are processed by those third-party services.
- Client disconnects (Stop button, closed tab) abort the in-flight upstream request, and provider failures are only logged server-side (`console.warn('[amexo] …')`) — never shown to visitors.
- Keys belong only in server-side environment variables. If a key has ever been pasted elsewhere (chat, email, repo), revoke it and issue a fresh one.

---

## Contact routing & pricing

`CONTACT` and `getWhatsAppPackageUrl()` in `src/data/portfolioData.ts` are the single source of truth for WhatsApp, phone, email and the three package CTAs (Starter ₹8,000+, Business ₹18,000+, Enterprise ₹39,000+; starting points in INR). Changing a number or link there updates every button, the footer, mobile menu and AMEXO handoffs.

---

## Motion & accessibility

- Respects `prefers-reduced-motion`: preloader is skipped, word/image/GSAP reveals render in their final state, process stages are all marked complete, marquee/spin/typing animations and the custom cursor are disabled, and auto-scrolling uses instant behaviour.
- No scroll hijacking; scrolling stays native. GSAP is used only for scroll-linked progress drawing.
- Custom cursor is enabled only for fine-pointer, hover-capable devices without reduced-motion preference; touch devices keep native behaviour.
- Semantics and keyboard support: skip link to `#main-content`, one `h1` in the Hero, labelled sections, `aria-expanded`/`aria-controls` accordion rows, live regions for pricing/chat/status, focus-visible outlines, Escape + focus restore + scroll lock + `inert` background on the mobile menu and AMEXO dialog, focus trapping in the AMEXO dialog.
- Images below the fold lazy-load; project images carry descriptive `alt` text; the hero's first project capture loads eagerly.
- No horizontal overflow from 320px to 1920px viewports.

---

## Deployment (Netlify)

`netlify.toml` builds with `npm run build`, publishes `dist`, and deploys `netlify/functions`. Before going live, set absolute `og:image` / `og:url` values in `index.html` for rich WhatsApp/LinkedIn previews once the production domain is fixed.

---

Mithesh Priyan M · Bengaluru, India · +91 78924 94411 · m.mitheshpriyan11@gmail.com
