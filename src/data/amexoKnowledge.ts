import { CONTACT, PRICING_PACKAGES, PROCESS_STAGES, PROJECTS, SERVICES } from './portfolioData';

export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  phrases: string[];
  answer: string;
  relatedPrompts?: string[];
}

export const AMEXO_INITIAL_MESSAGE =
  "Hey! I'm AMEXO, Mithesh's AI assistant. Ask me anything — about his work, services, pricing and process, or any topic at all.";

export const AMEXO_SUGGESTED_QUESTIONS = [
  'WHO IS MITHESH?',
  'SHOW ME HIS WORK',
  'HOW MUCH DOES A WEBSITE COST?',
  'EXPLAIN QUANTUM COMPUTING SIMPLY',
  'WRITE A PYTHON WEB SCRAPER',
  'PLAN A 3-DAY BENGALURU TRIP',
];

export const AMEXO_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'who-is-mithesh',
    keywords: ['who', 'mithesh', 'priyan', 'developer', 'bengaluru', 'location', 'background', 'bio', 'freelancer'],
    phrases: ['who is mithesh', 'tell me about mithesh', 'about the developer', 'where is he based'],
    answer:
      "Mithesh Priyan M is an independent creative web developer based in Bengaluru, India. He works directly with ambitious founders, brands, and companies to craft custom websites that combine editorial creative direction, thoughtful motion design, and high-performance frontend engineering — without agency middlemen.",
    relatedPrompts: ['SHOW ME HIS WORK', 'WHAT TECHNOLOGIES DOES HE USE?'],
  },
  {
    id: 'work-portfolio',
    keywords: ['work', 'projects', 'portfolio', 'built', 'clients', 'examples', 'case', 'sites', 'websites'],
    phrases: ['show me his work', 'what has he built', 'client projects', 'see portfolio'],
    answer: `Mithesh has designed and developed ${PROJECTS.length} featured client platforms across distinct industries:\n\n• RS Precision Shafts — Industrial manufacturing corporate architecture & product catalogue (rsprecisionshafts.in)\n• Imitation Tattoo Studio — Dark-themed expressive studio & booking experience (imitation1.netlify.app)\n• iSmile Dental Care — Patient-focused healthcare & appointment experience (mysmilecare1.netlify.app)\n• IN DESIGN Fabrics — Luxury couture & bridal textile catalogue (archived build; indesignfabrics.com)\n• Home Studios — Architecture & construction platform featuring 1:1 scale 3D walkthroughs (homestudios.vercel.app)\n• Chandni's Academy — Communication, confidence & corporate training platform in Bengaluru (chandinisacademy.vercel.app)\n• Liya's Animal & Bird Clinic — Veterinary & exotic pet care platform in Kothanur, Bengaluru (liyasvetclinic.vercel.app)\n• Nayak Associates — Legal & real estate advisory case study (private build, no public URL)\n\nYou can explore every available site in the Selected Work section above.`,
    relatedPrompts: ['WHAT SERVICES DOES HE OFFER?', 'HOW MUCH DOES A WEBSITE COST?'],
  },
  {
    id: 'services',
    keywords: ['service', 'services', 'offer', 'capabilities', 'seo', 'ecommerce', 'redesign'],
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
        (p) =>
          `• ${p.tier} (${p.subtitle}) — ${p.price}${
            p.originalPrice ? ` (was ${p.originalPrice})` : ''
          }\n  ${p.includes.slice(0, 3).join(' ')}`
      ).join('\n\n') +
      `\n\nYou can select any tier in the Pricing section to open WhatsApp directly with your chosen package.`,
    relatedPrompts: ['HOW CAN I START A PROJECT?', 'WHAT IS HIS PROCESS?'],
  },
  {
    id: 'tech-stack',
    keywords: ['tech', 'technology', 'technologies', 'stack', 'react', 'typescript', 'tailwind', 'gsap', 'framer', 'tools', 'html', 'css'],
    phrases: ['what technologies does he use', 'tech stack', 'what tools does he build with', 'frameworks'],
    answer:
      'Mithesh builds bespoke frontends using React, TypeScript, Tailwind CSS, GSAP, Framer Motion, and semantic HTML/CSS/JS — avoiding bloated page builders. Depending on the project, he integrates interactive HTML5 Canvas / 3D experiences, edge deployment on Netlify or Vercel, technical SEO architecture, and secure server-side AI integrations like AMEXO.',
    relatedPrompts: ['SHOW ME HIS WORK', 'HOW CAN I START A PROJECT?'],
  },
  {
    id: 'process',
    keywords: ['process', 'workflow', 'stages', 'steps', 'timeline', 'deliver', 'delivery', 'deadline'],
    phrases: ['what is his process', 'how does he work', 'how long does it take', 'development process'],
    answer:
      `Every project follows a clear 4-stage rhythm:\n\n` +
      PROCESS_STAGES.map((st) => `${st.number} — ${st.title}: ${st.description}`).join('\n') +
      `\n\nStarter landing pages typically ship in 5–7 days, and complete Business websites in 10–14 days.`,
    relatedPrompts: ['HOW MUCH DOES A WEBSITE COST?', 'HOW CAN I START A PROJECT?'],
  },
  {
    id: 'start-project',
    keywords: ['start', 'hire', 'contact', 'whatsapp', 'email', 'phone', 'reach', 'book', 'enquiry', 'quote'],
    phrases: ['how can i start a project', 'how to contact mithesh', 'hire mithesh', 'get in touch'],
    answer: `Starting a project is direct — no layers or account managers:\n\n• WhatsApp (fastest): ${CONTACT.phoneDisplay} (wa.me/917892494411)\n• Email: ${CONTACT.email}\n\nShare your business goal, website type, preferred timeline, and package tier, and Mithesh will reply directly.`,
    relatedPrompts: ['HOW MUCH DOES A WEBSITE COST?', 'WHAT IS HIS PROCESS?'],
  },
  {
    id: 'amexo-meta',
    keywords: ['amexo', 'assistant', 'chatbot', 'bot'],
    phrases: ['who are you', 'what is amexo', 'how does amexo work'],
    answer:
      "I'm AMEXO, Mithesh's AI assistant — a general-purpose chat model that can help with almost anything: his work, services, pricing and process, plus science, code, writing, maths, planning and everyday questions. Ask away.",
    relatedPrompts: ['WHO IS MITHESH?', 'WHAT TECHNOLOGIES DOES HE USE?'],
  },
];

export function matchAmexoFallback(query: string): {
  reply: string;
  relatedPrompts: string[];
  matched: boolean;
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
      matched: false,
    };
  }

  // Direct navigation/project queries
  const matchedProject = PROJECTS.find((p) => {
    const t = p.title.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    const firstWord = t.split(' ')[0];
    return (
      clean.includes(t) ||
      clean.includes(t.replace(/\s+/g, '')) ||
      (firstWord.length > 3 && clean.includes(firstWord))
    );
  });

  if (matchedProject) {
    const linkLine = matchedProject.liveUrl
      ? `\nLive URL: ${matchedProject.liveUrl}${matchedProject.archived ? ' (archived build)' : ''}`
      : '\nThis is a private build / case study with no public URL.';
    return {
      reply: `**${matchedProject.title}** (${matchedProject.industry}): ${matchedProject.description}\n\nServices: ${matchedProject.tags.join(', ')}.${linkLine}`,
      relatedPrompts: ['SHOW ME HIS WORK', 'HOW CAN I START A PROJECT?'],
      matched: true,
    };
  }

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;
  let singleKeywordHit = false;

  const tokens = clean.split(' ').filter((w) => w.length > 1);

  for (const entry of AMEXO_KNOWLEDGE_BASE) {
    let score = 0;

    for (const phrase of entry.phrases) {
      if (clean === phrase) score += 10;
      else if (clean.includes(phrase) || phrase.includes(clean)) score += 6;
    }

    const exactKeyword = tokens.length === 1 && entry.keywords.includes(tokens[0]);
    if (exactKeyword) score += 4;

    for (const token of tokens) {
      if (entry.keywords.includes(token)) {
        score += 2.5;
      } else if (token.length > 3 && entry.keywords.some((kw) => kw.startsWith(token) || token.startsWith(kw))) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
      singleKeywordHit = exactKeyword;
    }
  }

  // Only answer locally when the question is clearly about Mithesh / this site,
  // so an unrelated question never gets a mismatched portfolio answer.
  if (bestEntry && (bestScore >= 3.5 || singleKeywordHit)) {
    return {
      reply: bestEntry.answer,
      relatedPrompts: bestEntry.relatedPrompts ?? [],
      matched: true,
    };
  }

  return {
    reply: `I couldn't reach my AI backend just now — please try asking again in a moment.\n\nIn the meantime, I can still help with Mithesh's 8 client projects, services, pricing (₹8,000+ to ₹39,000+), process or tech stack — or you can message him directly on WhatsApp at ${CONTACT.phoneDisplay}.`,
    relatedPrompts: ['WHO IS MITHESH?', 'SHOW ME HIS WORK', 'HOW MUCH DOES A WEBSITE COST?'],
    matched: false,
  };
}
