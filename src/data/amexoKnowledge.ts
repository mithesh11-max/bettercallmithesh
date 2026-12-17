import { CONTACT, PRICING_PACKAGES, PROCESS_STAGES, PROJECTS, SERVICES } from './portfolioData';

export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  phrases: string[];
  answer: string;
  relatedPrompts?: string[];
}

export const AMEXO_INITIAL_MESSAGE =
  "Hey! I'm AMEXO, Mithesh's AI assistant. Curious about his work, services, pricing or development process? Ask me anything.";

export const AMEXO_SUGGESTED_QUESTIONS = [
  'WHO IS MITHESH?',
  'SHOW ME HIS WORK',
  'WHAT SERVICES DOES HE OFFER?',
  'HOW MUCH DOES A WEBSITE COST?',
  'WHAT TECHNOLOGIES DOES HE USE?',
  'HOW CAN I START A PROJECT?',
];

export const AMEXO_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'who-is-mithesh',
    keywords: ['who', 'mithesh', 'priyan', 'about', 'developer', 'bengaluru', 'location', 'background', 'bio'],
    phrases: ['who is mithesh', 'tell me about mithesh', 'about the developer', 'where is he based'],
    answer:
      "Mithesh Priyan M is an independent creative web developer based in Bengaluru, India. He works directly with ambitious founders, brands, and companies to craft custom websites that combine editorial creative direction, thoughtful motion design, and high-performance frontend engineering — without agency middlemen.",
    relatedPrompts: ['SHOW ME HIS WORK', 'WHAT TECHNOLOGIES DOES HE USE?'],
  },
  {
    id: 'work-portfolio',
    keywords: ['work', 'projects', 'portfolio', 'built', 'clients', 'examples', 'case', 'sites', 'websites'],
    phrases: ['show me his work', 'what has he built', 'client projects', 'see portfolio'],
    answer: `Mithesh has designed and developed ${PROJECTS.length} featured client platforms across distinct industries:\n\n• RS Precision Shafts — Industrial manufacturing corporate architecture & product catalogue (rsprecisionshafts.in)\n• Imitation Tattoo Studio — Dark-themed expressive studio & booking experience (imitation1.netlify.app)\n• iSmile Dental Care — Patient-focused healthcare & treatment portal (mysmilecare1.netlify.app)\n• IN DESIGN Fabrics — Luxury couture & bridal textile catalogue (indesignfabrics.com)\n• Home Studios — Architecture & construction platform featuring 1:1 scale 3D walkthroughs (homestudios.vercel.app)\n• Nayak Associates — Legal & real estate advisory case study (live link pending)\n\nYou can explore every deployed site in the Selected Work section above.`,
    relatedPrompts: ['WHAT SERVICES DOES HE OFFER?', 'HOW MUCH DOES A WEBSITE COST?'],
  },
  {
    id: 'services',
    keywords: ['service', 'services', 'offer', 'capabilities', 'do', 'build', 'design', 'ai', 'seo', 'ecommerce'],
    phrases: ['what services does he offer', 'what can he build', 'what does mithesh do', 'capabilities'],
    answer:
      `Mithesh handles the complete pipeline from concept to launch across ${SERVICES.length} core disciplines:\n\n` +
      SERVICES.map((s) => `${s.number} — ${s.title}: ${s.description}`).join('\n'),
    relatedPrompts: ['HOW MUCH DOES A WEBSITE COST?', 'WHAT IS HIS PROCESS?'],
  },
  {
    id: 'pricing',
    keywords: ['price', 'pricing', 'cost', 'much', 'budget', 'package', 'packages', 'starter', 'business', 'enterprise', 'rate', 'rupees'],
    phrases: ['how much does a website cost', 'what are his prices', 'pricing packages', 'rates'],
    answer:
      `Mithesh offers three transparent starting tiers (all project-scoped):\n\n` +
      PRICING_PACKAGES.map(
        (p) => `• ${p.tier} (${p.subtitle}) — ${p.price}\n  ${p.includes.slice(0, 3).join(' ')}`
      ).join('\n\n') +
      `\n\nYou can select any tier in the Pricing section to open WhatsApp directly with your chosen package.`,
    relatedPrompts: ['HOW CAN I START A PROJECT?', 'WHAT IS HIS PROCESS?'],
  },
  {
    id: 'tech-stack',
    keywords: ['tech', 'technology', 'technologies', 'stack', 'react', 'typescript', 'tailwind', 'gsap', 'framer', 'tools', 'code', 'html', 'css'],
    phrases: ['what technologies does he use', 'tech stack', 'what tools does he build with', 'frameworks'],
    answer:
      'Mithesh builds bespoke frontends using React, TypeScript, Tailwind CSS, GSAP, Framer Motion, and semantic HTML/CSS/JS — avoiding bloated page builders. Depending on the project, he integrates interactive HTML5 Canvas / 3D experiences, edge deployment on Netlify or Vercel, technical SEO architecture, and secure server-side AI integrations like AMEXO.',
    relatedPrompts: ['SHOW ME HIS WORK', 'HOW CAN I START A PROJECT?'],
  },
  {
    id: 'process',
    keywords: ['process', 'workflow', 'stages', 'steps', 'how', 'timeline', 'days', 'weeks', 'deliver', 'delivery'],
    phrases: ['what is his process', 'how does he work', 'how long does it take', 'development process'],
    answer:
      `Every project follows a clear 4-stage rhythm:\n\n` +
      PROCESS_STAGES.map((st) => `${st.number} — ${st.title}: ${st.description}`).join('\n') +
      `\n\nStarter landing pages typically ship in 5–7 days, and complete Business websites in 10–14 days.`,
    relatedPrompts: ['HOW MUCH DOES A WEBSITE COST?', 'HOW CAN I START A PROJECT?'],
  },
  {
    id: 'start-project',
    keywords: ['start', 'hire', 'contact', 'whatsapp', 'email', 'phone', 'call', 'reach', 'book', 'talk', 'connect'],
    phrases: ['how can i start a project', 'how to contact mithesh', 'hire mithesh', 'get in touch'],
    answer: `Starting a project is direct — no layers or account managers:\n\n• WhatsApp (fastest): ${CONTACT.phoneDisplay} (wa.me/917892494411)\n• Email: ${CONTACT.email}\n\nShare your business goal, website type, preferred timeline, and package tier, and Mithesh will reply directly.`,
    relatedPrompts: ['HOW MUCH DOES A WEBSITE COST?', 'WHAT IS HIS PROCESS?'],
  },
  {
    id: 'amexo-meta',
    keywords: ['amexo', 'you', 'assistant', 'ai', 'bot', 'model', 'demo'],
    phrases: ['who are you', 'what is amexo', 'how does amexo work'],
    answer:
      "I'm AMEXO, Mithesh's digital assistant built directly into this portfolio. When server-side AI credentials are configured, I stream responses through a secure backend endpoint without exposing API keys. In Demo Mode, I run on a verified local knowledge engine grounded strictly in Mithesh's real portfolio, services, and pricing.",
    relatedPrompts: ['WHO IS MITHESH?', 'WHAT TECHNOLOGIES DOES HE USE?'],
  },
];

export function matchAmexoFallback(query: string): {
  reply: string;
  relatedPrompts: string[];
} {
  const clean = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) {
    return {
      reply: AMEXO_INITIAL_MESSAGE,
      relatedPrompts: AMEXO_SUGGESTED_QUESTIONS.slice(0, 3),
    };
  }

  // Direct navigation/project queries
  const matchedProject = PROJECTS.find((p) => {
    const t = p.title.toLowerCase();
    const firstWord = t.split(' ')[0];
    return clean.includes(t) || (firstWord.length > 3 && clean.includes(firstWord));
  });

  if (matchedProject) {
    return {
      reply: `${matchedProject.title} (${matchedProject.industry}): ${matchedProject.description}\n\nCapabilities: ${matchedProject.tags.join(', ')}.\nLive URL: ${matchedProject.liveUrl}`,
      relatedPrompts: ['SHOW ME HIS WORK', 'HOW CAN I START A PROJECT?'],
    };
  }

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  const tokens = clean.split(' ').filter((w) => w.length > 1);

  for (const entry of AMEXO_KNOWLEDGE_BASE) {
    let score = 0;

    for (const phrase of entry.phrases) {
      if (clean === phrase) score += 10;
      else if (clean.includes(phrase) || phrase.includes(clean)) score += 6;
    }

    for (const token of tokens) {
      if (entry.keywords.includes(token)) {
        score += 2.5;
      } else if (entry.keywords.some((kw) => kw.startsWith(token) || token.startsWith(kw))) {
        score += 1.2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return {
      reply: bestEntry.answer,
      relatedPrompts: bestEntry.relatedPrompts ?? [],
    };
  }

  return {
    reply: `I don't have verified information on that specific question in offline Demo Mode. I can tell you about Mithesh's 6 client projects, services, pricing (₹8,000+ to ₹39,000+), process, or tech stack — or you can message Mithesh directly on WhatsApp at ${CONTACT.phoneDisplay}.`,
    relatedPrompts: ['WHO IS MITHESH?', 'SHOW ME HIS WORK', 'HOW MUCH DOES A WEBSITE COST?'],
  };
}
