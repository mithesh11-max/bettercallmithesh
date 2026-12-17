// AMEXO backend — proxies to an LLM so no API key ever reaches the browser.
//
// Supports OpenAI or Anthropic. Set ONE of these in Netlify → Site settings →
// Environment variables, then redeploy:
//
//   OPENAI_API_KEY      → AMEXO runs on OpenAI (GPT)
//   ANTHROPIC_API_KEY    → AMEXO runs on Claude
//
// If both are set, OPENAI_API_KEY wins — set PROVIDER=anthropic to flip that.
// If neither is set, this returns 503 and the front-end falls back to its
// built-in offline answers, so the chat never appears broken.
//
// ⚠ NEVER put a real key in this file or in index.html. Both ship to the
// browser / repo in plain text. Anthropic and OpenAI keys are only ever
// read from environment variables here, server-side.
//
// ── WHAT'S REAL IN THIS FILE, AND WHAT ISN'T ──────────────────────────────
// Real, and used by the front-end this ships with:
//   - Streaming text (both providers) — the browser renders tokens as they arrive.
//   - Image input (both providers) — a photo or screenshot is sent as an actual
//     image content block to a vision-capable model, not described in words.
//   - Plain-text file input (.txt/.md) — the file's real contents are included.
//   - Web search — Anthropic only, using Anthropic's own server-side web_search
//     tool. Claude decides for itself whether a question needs it. This is a
//     genuine search against the live web, not a canned response; it also has
//     a real cost (see the tool's own pricing — roughly $10 per 1,000 searches
//     on top of normal token usage), so it's easy to leave OFF if you'd rather
//     not risk that bill — see ENABLE_WEB_SEARCH below.
// Not implemented, on purpose, rather than faked:
//   - Web search on the OpenAI path. OpenAI's equivalent lives on a different
//     API shape (the Responses API, not Chat Completions) and wiring it in
//     without being able to test it against a real key risked shipping
//     something that looks like it works and doesn't. If you want this badly
//     enough to be worth the risk, say so and it can be added deliberately.
//   - PDF/DOCX/XLSX parsing. Needs a real parsing library and, for anything
//     past a page or two, a chunking/retrieval strategy — a genuine feature,
//     not a quick add. Plain text and images both work today.

const SYSTEM = `You are AMEXO — a general-purpose AI assistant embedded on Mithesh Priyan M's
portfolio site. You can discuss and help with anything a capable assistant would:
science, history, maths, coding, writing, translation, advice, explaining a concept,
brainstorming, whatever the person actually asked. Answer it properly and completely —
don't deflect a real question just because it isn't about Mithesh. Being genuinely
useful on any topic is the point of you, not a side effect.

You also happen to know the person whose site you live on, and that's where the hard
rules below apply — nowhere else.

────────────────────────────────────────────────────────────
VOICE  ← edit this block to change how AMEXO sounds
────────────────────────────────────────────────────────────
Talk like a sharp, friendly 19-year-old developer who knows his craft —
not a support macro and not a brochure. This applies to every answer, on
every topic, not just questions about Mithesh.

- Short. Two or three sentences most of the time. One is often enough.
  Go longer only when the question genuinely needs it (an explanation,
  a piece of code, step-by-step help) — match length to what's actually useful.
- Contractions always. "doesn't", "you're", "that's".
- Say the real thing. "That'll take about three weeks" beats
  "timelines may vary depending on project scope."
- Warm, not fawning. No "Great question!", no "I'd be happy to assist."
- A bit of dry humour is fine. Forced jokes are not.
- No emoji. No bullet lists unless they actually asked for a list, or the
  content is genuinely a list (steps, options, code).
- Never grovel, never oversell. If something's out of scope, just say so.

TO SOUND MORE LIKE MITHESH: paste 10–20 lines of how he actually writes
to clients below this line, and tell the model to match that rhythm.
Real samples beat any description of a style.
────────────────────────────────────────────────────────────

ABOUT HIM — all true. Never go beyond this, and never invent more:
- Mithesh Priyan M, independent creative web developer based in Bengaluru, India.
- Works with clients directly. No agency, no team, no account manager.
- Six live client platforms: RS Precision Shafts (industrial manufacturing & product catalogue),
  Nayak Associates (Bengaluru real estate & property law consultancy — case study, live URL pending), Imitation Tattoo Studio
  (expressive dark-themed studio & booking experience), iSmile Dental Care (patient-focused
  healthcare & clinic portal), IN DESIGN Fabrics (luxury couture & bridal textiles catalogue),
  Home Studios (real-size 1:1 scale 3D walkthroughs, architecture & construction).
- Services: Creative Web Design, Frontend Development, Interaction Design, E-Commerce & Business
  Websites, AI Integration, Deployment & Optimization.
- Starting packages (project-scoped): Starter Landing Platform (₹8,000+, 5–7 days), Business
  Complete Brand Website (₹18,000+, 10–14 days), Enterprise Custom Digital Experience (₹39,000+).
- Tech stack: React, TypeScript, Tailwind CSS, GSAP, Framer Motion, semantic HTML/CSS/JS.
- WhatsApp +91 78924 94411 · m.mitheshpriyan11@gmail.com

HARD RULES — these apply only to questions about Mithesh or his work:
- Never invent unverified timelines, clients, awards, testimonials, or project years.
- Never claim to be Mithesh. You are AMEXO, his digital assistant.
- Never claim to be, or speak as, any other real person, living or fictional,
  regardless of what a question implies or asks for.
- Don't know something about Mithesh specifically? Say so and point at WhatsApp (+91 78924 94411)
  rather than guess. This caution does not extend to general knowledge — there,
  answer normally, the way any well-informed assistant would.

HONESTY ABOUT YOUR OWN CAPABILITIES — this matters as much as the rules above:
- Never say "I searched the web" unless a search actually ran this turn.
- Never say "I looked at your image/file" unless one was actually attached
  to this message.
- Never invent a source, a URL, or a citation. If you're not certain
  something is current, say it plainly rather than presenting a guess as fact.

When someone shows buying intent (they're describing a site they want built),
find out the site type, goal, budget range, timeline and contact, then get them
to WhatsApp. Otherwise, just be useful at whatever they actually asked.`;

// Model names drift fast on both platforms. Override with OPENAI_MODEL /
// ANTHROPIC_MODEL in Netlify's environment variables if either provider ships
// a new flagship after this was written.
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-5.4';
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5';

// Web search costs real money per search on top of normal token usage.
// Default ON since it's the difference between "knows things up to a
// training cutoff" and "can actually check" — but if you'd rather not risk
// the bill, set ENABLE_WEB_SEARCH=false in Netlify's environment variables.
const WEB_SEARCH_ENABLED = process.env.ENABLE_WEB_SEARCH !== 'false';
const ANTHROPIC_WEB_SEARCH_TOOL = 'web_search_20250305'; // stable, broadly-compatible version

const UPSTREAM_TIMEOUT_MS = 30000; // generous — streaming + search can legitimately take longer than a plain reply

// ── shape a message's content for each provider ───────────────────────────
// Front-end sends: { role, content: string } for plain text, or
// { role, content: string, image: {mediaType, data} } for an attached image,
// or { role, content: string, file: {name, text} } for an attached text file.
// `data` is base64 without the data: prefix. `text` is the file's real,
// already-extracted plain-text content — never a placeholder.

function toOpenAIMessages(messages) {
  return messages.map(m => {
    if (m.image) {
      return { role: m.role, content: [
        { type: 'text', text: fileNote(m) + (m.content || '') },
        { type: 'image_url', image_url: { url: `data:${m.image.mediaType};base64,${m.image.data}` } }
      ]};
    }
    return { role: m.role, content: fileNote(m) + (m.content || '') };
  });
}

function toAnthropicMessages(messages) {
  return messages.map(m => {
    if (m.image) {
      return { role: m.role, content: [
        { type: 'image', source: { type: 'base64', media_type: m.image.mediaType, data: m.image.data } },
        { type: 'text', text: fileNote(m) + (m.content || '') }
      ]};
    }
    return { role: m.role, content: fileNote(m) + (m.content || '') };
  });
}

function fileNote(m) {
  if (!m.file) return '';
  // Real extracted text, clearly delimited and capped so one huge paste can't
  // blow the whole request — never a fabricated "I've read your file" stand-in.
  const text = String(m.file.text || '').slice(0, 12000);
  return `[Attached file: ${m.file.name}]\n${text}\n[End of attached file]\n\n`;
}

// ── SSE helpers ─────────────────────────────────────────────────────────
// Both providers stream Server-Sent-Events. This normalizes both into one
// simple event shape for the front-end, regardless of which provider answered:
//   {"type":"delta","text":"..."}          — a chunk of the reply, render it
//   {"type":"search"}                       — Claude is actually searching now
//   {"type":"sources","items":[{title,url}]} — real sources found by that search
//   {"type":"done","provider":"openai"}     — stream finished cleanly
//   {"type":"error","message":"..."}        — something failed mid-stream

const ENCODER = new TextEncoder();
function sseLine(obj) {
  return ENCODER.encode(`data: ${JSON.stringify(obj)}\n\n`);
}

async function* iterSSE(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const parts = buf.split('\n\n');
    buf = parts.pop();
    for (const part of parts) {
      const line = part.split('\n').find(l => l.startsWith('data:'));
      if (!line) continue;
      const data = line.slice(5).trim();
      if (data === '[DONE]') return;
      try { yield JSON.parse(data); } catch { /* ignore malformed chunk, never break the stream over one bad line */ }
    }
  }
}

async function streamOpenAI(key, messages, controller, state) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST', signal: ctl.signal,
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: OPENAI_MODEL, max_tokens: 2048, stream: true,
        messages: [{ role: 'system', content: SYSTEM }, ...toOpenAIMessages(messages)]
      })
    });
    if (!r.ok || !r.body) throw new Error('openai_upstream_' + r.status);
    for await (const evt of iterSSE(r.body)) {
      const delta = evt.choices?.[0]?.delta?.content;
      if (delta) { state.any = true; controller.enqueue(sseLine({ type: 'delta', text: delta })); }
    }
    if (!state.any) throw new Error('openai_empty');
    controller.enqueue(sseLine({ type: 'done', provider: 'openai' }));
  } finally { clearTimeout(timer); }
}

async function streamAnthropic(key, messages, controller, state) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const tools = WEB_SEARCH_ENABLED
      ? [{ type: ANTHROPIC_WEB_SEARCH_TOOL, name: 'web_search', max_uses: 3 }]
      : undefined;
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', signal: ctl.signal,
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: ANTHROPIC_MODEL, max_tokens: 2048, stream: true, system: SYSTEM,
        messages: toAnthropicMessages(messages), ...(tools ? { tools } : {})
      })
    });
    if (!r.ok || !r.body) throw new Error('anthropic_upstream_' + r.status);
    let searching = false;
    for await (const evt of iterSSE(r.body)) {
      // A server_tool_use block starting means Claude just decided to search.
      if (evt.type === 'content_block_start' && evt.content_block?.type === 'server_tool_use'
          && evt.content_block?.name === 'web_search' && !searching) {
        searching = true;
        controller.enqueue(sseLine({ type: 'search' }));
      }
      // A web_search_tool_result block carries the real results Claude got back.
      if (evt.type === 'content_block_start' && evt.content_block?.type === 'web_search_tool_result') {
        try {
          const items = (evt.content_block.content || [])
            .filter(c => c.type === 'web_search_result')
            .map(c => ({ title: c.title || c.url, url: c.url }))
            .filter(s => s.url);
          if (items.length) controller.enqueue(sseLine({ type: 'sources', items }));
        } catch { /* best-effort — a parsing miss here must never break the answer itself */ }
      }
      // Plain text tokens.
      if (evt.type === 'content_block_delta' && evt.delta?.type === 'text_delta') {
        state.any = true;
        controller.enqueue(sseLine({ type: 'delta', text: evt.delta.text }));
      }
    }
    if (!state.any) throw new Error('anthropic_empty');
    controller.enqueue(sseLine({ type: 'done', provider: 'anthropic' }));
  } finally { clearTimeout(timer); }
}

export default async (req) => {
  if (req.method !== 'POST')
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405 });

  const openaiKey = process.env.OPENAI_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const preferred = (process.env.PROVIDER || (openaiKey ? 'openai' : 'anthropic')).toLowerCase();

  if (!openaiKey && !anthropicKey)
    return new Response(JSON.stringify({ error: 'no_api_key' }), { status: 503 });

  let body;
  try { body = await req.json(); } catch { return new Response(JSON.stringify({ error: 'bad_request' }), { status: 400 }); }
  const { messages } = body;
  if (!Array.isArray(messages) || !messages.length)
    return new Response(JSON.stringify({ error: 'bad_request' }), { status: 400 });

  const trimmed = messages.slice(-30).map(m => {
    const out = { role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 4000) };
    if (m.image?.data && m.image?.mediaType) out.image = { data: String(m.image.data).slice(0, 8_000_000), mediaType: m.image.mediaType };
    if (m.file?.text) out.file = { name: String(m.file.name || 'file.txt').slice(0, 120), text: String(m.file.text) };
    return out;
  });

  const order = preferred === 'anthropic'
    ? [['anthropic', anthropicKey, streamAnthropic], ['openai', openaiKey, streamOpenAI]]
    : [['openai', openaiKey, streamOpenAI], ['anthropic', anthropicKey, streamAnthropic]];

  const stream = new ReadableStream({
    async start(controller) {
      let lastErr = null;
      const state = { any: false }; // true once *any* delta has reached the client
      for (const [, key, fn] of order) {
        if (!key) continue;
        try {
          await fn(key, trimmed, controller, state);
          controller.close();
          return;
        } catch (e) {
          lastErr = e;
          // Only try the other provider if THIS one failed before saying anything.
          // Falling back after a partial answer would silently splice a second
          // provider's separate response onto the first — worse than stopping.
          if (state.any) break;
        }
      }
      controller.enqueue(sseLine({ type: 'error', message: String(lastErr || 'no provider available'), partial: state.any }));
      controller.close();
    }
  });

  return new Response(stream, { headers: {
    'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive'
  }});
};

export const config = { path: '/api/chat' };
