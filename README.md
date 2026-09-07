# Mithesh Priyan M — Portfolio

A single-page site — header, sections stacked top to bottom, footer. No video, no
pinned/fixed backdrop, no scroll-linked motion. Plain HTML/CSS/JS, no build step,
no framework.

```
index.html
assets/
  portrait.jpg
  work/01-rs-precision-shafts.jpg   ← real screenshot, RS Industries
  work/02-nayak-associates.jpg       ← real screenshot, Nayak Associates
  work/03-imitation.jpg              ← real screenshot, Imitation Tattoo Studio
  work/04-my-smile-care.jpg          ← real screenshot, iSmile Dental Care
  work/05-in-design-fabrics.jpg      ← real screenshot, IN DESIGN Luxury Fabrics
  work/06-home-studios.jpg          ← real screenshot, Home Studios
netlify/functions/chat.mjs           ← AMEXO backend
netlify.toml · robots.txt
```

## Deploy

Drag the folder onto app.netlify.com/drop, or connect the repo. `netlify.toml`
already points at the functions directory.

---

## The work section now shows real screenshots

Six real screenshots of live client platforms: RS Precision Shafts, Nayak Associates,
Imitation Tattoo Studio, iSmile Dental Care, IN DESIGN Luxury Fabrics, and Home Studios.
Cropped left/top-anchored (not centered) so headlines that start at the left edge, like
Nayak's and Imitation's, don't get cut off.

**Two things got corrected while placing them, because the screenshots showed the real
site content clearly enough to check against:**

- "Imitation" was categorized as Brand · Retail. The real site is **Imitation Tattoo
  Studio** — a body art studio. Category, tags and every mention in AMEXO's knowledge
  (both the offline answers and the online system prompt) now say that.
- "My Smile Care" doesn't match what the site displays. The real brand is **iSmile
  Dental Care & Implant Centre**. Same corrections applied everywhere.
- "RS Precision Shafts" is now "**RS Industries**", matching the site's own logo —
  "precision shafts" was the domain slug, not necessarily the display name.

If any of these three should go back to how they were, or if I've misread the intent
behind any of the five screenshots, easy to fix — the display name, category and
search tags for each project all live together in `const PROJECTS` near the top of
the script section in `index.html`.

Adding a sixth project later: same pattern. Add an entry to `PROJECTS`, drop a
screenshot at the path you gave it. If the file's missing, that card just shows its
drawn placeholder — nothing breaks either way.

---

## AMEXO — what changed, and an honest note on the document you sent

You sent a 90-section spec for turning AMEXO into a full AI product: user accounts,
authentication, a database, multi-tenant "Projects," cross-device memory, an admin
panel, voice architecture, usage billing tiers. I didn't build any of that
infrastructure, and I want to be direct about why rather than quietly skip it.

**None of it exists here to build on.** This is one static HTML file and one
serverless function — no framework, no database, no auth layer. The document itself
says "inspect the existing database schema" and "preserve the existing admin panel";
inspecting honestly turns up neither. Building fake versions of accounts, memory, or
multi-tenant projects would violate that same document's own core rule — "no fake
features, no buttons that do nothing." Building *real* versions means standing up a
database and an auth provider for what is currently a free portfolio site, which is
an infrastructure decision worth making deliberately, not one to back into by scope-
creeping a chat widget.

**What I did instead:** pulled every piece of that document that's genuinely
achievable within a static site plus one function, and implemented those for real,
tested, not stubbed.

### Built, real, and tested

| Feature | What's actually happening |
|---|---|
| **Streaming responses** | Real token-by-token streaming from both providers via Server-Sent Events. Verified with a genuinely delayed test server, not just a mocked instant response — confirmed the UI renders incrementally rather than waiting for the full reply. |
| **Stop generation** | A real `AbortController` cancels the in-flight request. Confirmed the text stops growing the moment you click Stop, not just that the button disappears. |
| **Copy / Regenerate** | Copy uses the real Clipboard API. Regenerate re-sends the same request and replaces the answer in place — checked it doesn't duplicate the message or drift out of sync with the saved history. |
| **Real web search** | Anthropic's actual server-side `web_search` tool (`web_search_20250305`) — a genuine, current, documented Anthropic API feature, checked against Anthropic's own docs before wiring it in rather than assumed from memory. Claude decides for itself when a question needs it; when it does, a real "Searching the web…" status shows and real, clickable sources are attached to the answer. **This has a real cost** — roughly $10 per 1,000 searches on top of normal token usage — so it's default-on but a one-line env var (`ENABLE_WEB_SEARCH=false`) turns it off if you'd rather not risk the bill. |
| **Image upload (vision)** | A real photo or screenshot is sent as an actual image content block to a vision-capable model — not described in words, not faked. Works with both providers. |
| **Text file upload** | `.txt`/`.md` files are read client-side and their real, actual content is included in the message — not a placeholder claiming the file was read. |
| **Voice input** | The real Web Speech API. The mic button only appears in browsers that actually support it (Chrome, Edge) — hidden entirely elsewhere rather than shown as a dead button in Safari or Firefox. |
| **Conversation persistence** | Real, but honestly scoped: `localStorage` on the visitor's own browser, so a conversation survives a reload on the same device. This is *not* a cross-device account system — it doesn't survive a new browser or a different phone, and it never claims to. A visible Clear button wipes it. |
| **Hallucination guardrails** | The system prompt now explicitly forbids AMEXO from claiming it searched, read a file, or looked at an image unless that actually happened this turn — directly matching section 42 of your document, and now actually true given the capabilities above are real. |

### Deliberately not built, and why

| Not built | Why |
|---|---|
| User accounts / authentication | No backend to hold them. A real implementation needs a database and an auth provider — a genuine infrastructure decision, not a quick add to a static site. |
| Cross-device memory, multi-tenant "Projects" | Same reason — these are database-backed concepts. `localStorage` conversation persistence covers the honest, achievable version of "remembers your conversation." |
| Admin panel / usage analytics dashboard | Nothing exists to observe — there's no backend collecting this data yet. |
| PDF / DOCX / XLSX parsing | Needs a real parsing library and, for anything past a page or two, a proper chunking/retrieval strategy. A genuine feature, not a quick add — plain text and images both work today as the honest subset. |
| Web search on the OpenAI path | OpenAI's equivalent lives on a different API shape (the Responses API, not Chat Completions) than what this backend uses. Wiring it in without a real key to test against risked shipping something that looks like it works and doesn't. Anthropic's path has real search; OpenAI's doesn't, until this is worth doing properly. |
| Read-aloud (text-to-speech) | Voice *input* is real and shipped. Output was left out to keep this round's scope honest rather than half-finished. |

### Two real bugs this round, caught by testing rather than assumed away

1. **A stream-encoding bug.** The backend was enqueueing raw JavaScript strings into
   the response stream instead of encoded bytes — spec-incorrect for a `Response`
   body. Found immediately by testing against a mocked stream (`TypeError` on decode),
   fixed by encoding with `TextEncoder` before enqueueing.
2. **A provider-fallback bug.** If a provider failed *after* already streaming some
   text (a mid-request network drop, say), the code would try the second provider —
   which would then start appending its own, separate answer onto the same message,
   producing a garbled mash of two different responses. Fixed: once any real content
   has reached the client, a failure stops the stream cleanly with a `partial: true`
   signal instead of silently blending two providers together. Verified with a test
   server that genuinely drops the connection mid-stream, not just a synchronous mock.
3. **A CSS specificity bug**, caught from an actual screenshot, not code review alone:
   the Stop button was visible before anything had even been sent. An ID-selector
   `display:flex` rule was silently overriding the browser's own `[hidden]` behavior.
   Fixed with `[hidden]{display:none !important}` near the top of the stylesheet — the
   standard, durable fix for this exact class of bug, so it can't recur if more
   hidden-toggle elements are added later.

### Setting it up

`netlify/functions/chat.mjs` supports **either** OpenAI or Anthropic. Set one key in
Netlify → Site settings → Environment variables, then redeploy:

| Variable | Effect |
|---|---|
| `OPENAI_API_KEY` | AMEXO runs on GPT |
| `ANTHROPIC_API_KEY` | AMEXO runs on Claude — and gets real web search |
| `PROVIDER` | optional — `openai` or `anthropic`, if both keys are set and you want one preferred |
| `OPENAI_MODEL` / `ANTHROPIC_MODEL` | optional — override the default model name if either platform ships something newer |
| `ENABLE_WEB_SEARCH` | optional — set to `false` to turn off Anthropic web search and its per-search cost |

**Never put a key in `index.html` or commit one to a public repo.** Keys belong only
in Netlify's environment variables, read server-side by this function.

**If a key has ever been pasted anywhere outside your own environment variables —
a chat, an email, a doc — treat it as compromised and revoke it immediately**
(OpenAI: platform.openai.com/api-keys · Anthropic: console.anthropic.com), then
generate a fresh one and add *that* to Netlify.

## Giving AMEXO your voice

`chat.mjs` opens with a `VOICE` block. Paste 10–20 lines of how you actually write to
clients underneath it. The offline answers in `index.html` (the `KB` array) carry
their own copy of the same voice — edit those too, so it doesn't sound like two
different assistants depending on whether the API key is working.

## Contact routing

Two constants, `WA` and `MAIL`, near the top of the script. Every WhatsApp button, the
phone number, the email links and the AMEXO brief handoff all derive from those two.

## Before sending to a client

- Open it on a real phone — test attach, mic, and streaming there specifically; this
  environment can verify the code runs correctly, but can't fully substitute for a
  real device on a real connection.
- Set `og:image` to an absolute URL or WhatsApp/LinkedIn previews stay blank.
- If you turn on Anthropic web search, ask AMEXO something time-sensitive and confirm
  a real "Searching the web…" status and real source links appear — that's the one
  piece of this round I could verify structurally (with a mocked stream matching
  Anthropic's documented event shapes) but not against Anthropic's live API, since I
  don't have a real key to test with.

---
Mithesh Priyan M · Bengaluru · +91 78924 94411 · m.mitheshpriyan11@gmail.com
