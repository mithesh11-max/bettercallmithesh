/* ═════════════════════════════════════════════════════════════════════
   AMEXO AI CORE — MATCHING ENGINE, TASK EXECUTOR & MEMORY SYSTEM
   Architecture: NLP Tokenizer · Fuzzy Matcher · Task Engine · Commands · Memory
═════════════════════════════════════════════════════════════════════ */

(function(root) {
  'use strict';

  // ────────────────────────────────────────────────────────────
  // 1. TEXT NORMALIZATION, CONTRACTIONS & SYNONYMS
  // ────────────────────────────────────────────────────────────
  const CONTRACTIONS = {
    "what's": "what is",
    "who's": "who is",
    "it's": "it is",
    "that's": "that is",
    "there's": "there is",
    "here's": "here is",
    "can't": "cannot",
    "don't": "do not",
    "doesn't": "does not",
    "won't": "will not",
    "i'm": "i am",
    "you're": "you are",
    "we're": "we are",
    "they're": "they are",
    "isn't": "is not",
    "aren't": "are not",
    "wasn't": "was not",
    "weren't": "were not",
    "haven't": "have not",
    "hasn't": "has not",
    "u": "you",
    "ur": "your",
    "r": "are",
    "wat": "what",
    "wats": "what is",
    "plz": "please",
    "pls": "please",
    "thx": "thanks",
    "thanx": "thanks",
    "bcoz": "because",
    "cuz": "because",
    "abt": "about"
  };

  const SYNONYMS = {
    "website": "site",
    "websites": "site",
    "webpage": "site",
    "developer": "dev",
    "developers": "dev",
    "development": "dev",
    "programmer": "dev",
    "coding": "dev",
    "engineer": "dev",
    "cost": "price",
    "costs": "price",
    "pricing": "price",
    "rate": "price",
    "rates": "price",
    "fee": "price",
    "fees": "price",
    "quote": "price",
    "budget": "price",
    "work": "portfolio",
    "projects": "portfolio",
    "portfolio": "portfolio",
    "clients": "portfolio",
    "archives": "portfolio",
    "case-studies": "portfolio",
    "js": "javascript",
    "ts": "typescript",
    "seo": "search-engine-optimization",
    "speed": "performance",
    "fast": "performance",
    "phone": "contact",
    "call": "contact",
    "email": "contact",
    "mail": "contact",
    "reach": "contact",
    "message": "contact",
    "hire": "contact"
  };

  const STOP_WORDS = new Set([
    "a", "an", "the", "in", "on", "at", "to", "for", "of", "and",
    "is", "are", "am", "be", "been", "was", "were", "do", "does",
    "did", "have", "has", "had", "can", "could", "would", "should",
    "tell", "me", "about", "give", "show", "please", "just", "very"
  ]);

  function normalizeText(text) {
    if (!text || typeof text !== 'string') return '';
    let str = text.toLowerCase().trim();

    // Replace contractions
    Object.keys(CONTRACTIONS).forEach(k => {
      const reg = new RegExp('\\b' + k + '\\b', 'g');
      str = str.replace(reg, CONTRACTIONS[k]);
    });

    // Remove punctuation except essential symbols
    str = str.replace(/[^a-z0-9\s\+\-\*\/\%\.\^\=]/g, ' ');
    str = str.replace(/\s+/g, ' ').trim();
    return str;
  }

  function tokenize(text) {
    const norm = normalizeText(text);
    if (!norm) return [];
    return norm.split(' ').filter(t => t.length > 0);
  }

  function extractKeywords(tokens) {
    return tokens
      .filter(t => !STOP_WORDS.has(t) && t.length > 1)
      .map(t => SYNONYMS[t] || t);
  }

  // Levenshtein distance for typo tolerance
  function levenshtein(a, b) {
    if (a === b) return 0;
    const al = a.length, bl = b.length;
    if (al === 0) return bl;
    if (bl === 0) return al;
    const matrix = [];
    for (let i = 0; i <= bl; i++) matrix[i] = [i];
    for (let j = 0; j <= al; j++) matrix[0][j] = j;

    for (let i = 1; i <= bl; i++) {
      for (let j = 1; j <= al; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            matrix[i][j - 1] + 1,     // insertion
            matrix[i - 1][j] + 1      // deletion
          );
        }
      }
    }
    return matrix[bl][al];
  }

  function similarityRatio(s1, s2) {
    const maxLen = Math.max(s1.length, s2.length);
    if (maxLen === 0) return 1.0;
    const dist = levenshtein(s1, s2);
    return (maxLen - dist) / maxLen;
  }

  function jaccardSimilarity(setA, setB) {
    if (setA.size === 0 && setB.size === 0) return 1.0;
    let intersection = 0;
    setA.forEach(item => { if (setB.has(item)) intersection++; });
    const union = setA.size + setB.size - intersection;
    return union === 0 ? 0 : intersection / union;
  }

  // ────────────────────────────────────────────────────────────
  // 2. CONVERSATION CONTEXT & MEMORY
  // ────────────────────────────────────────────────────────────
  class AmexoMemory {
    constructor(maxMessages = 20) {
      this.maxMessages = maxMessages;
      this.messages = [];
      this.activeContext = {
        lastTopic: null,
        lastCategory: null,
        lastProject: null,
        lastAnswer: null,
        mode: 'reactor'
      };
    }

    addMessage(role, text, metadata = {}) {
      this.messages.push({
        id: 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        role, // 'user' | 'assistant' | 'system'
        text,
        timestamp: new Date().toISOString(),
        metadata
      });

      if (this.messages.length > this.maxMessages) {
        this.messages.shift();
      }

      if (metadata.category) this.activeContext.lastCategory = metadata.category;
      if (metadata.topic) this.activeContext.lastTopic = metadata.topic;
      if (metadata.project) this.activeContext.lastProject = metadata.project;
    }

    getRecentContext() {
      return this.activeContext;
    }

    clear() {
      this.messages = [];
      this.activeContext = {
        lastTopic: null,
        lastCategory: null,
        lastProject: null,
        lastAnswer: null,
        mode: this.activeContext.mode
      };
    }
  }

  // ────────────────────────────────────────────────────────────
  // 3. DETERMINISTIC TASK ENGINE
  // ────────────────────────────────────────────────────────────
  const AmexoTaskEngine = {
    // 3.1 Arithmetic calculations
    evaluateMath(input) {
      const clean = input.toLowerCase()
        .replace(/what is|calculate|solve|evaluate|compute|\?/g, '')
        .trim();

      // Check for percentage: "15% of 800"
      const pctMatch = clean.match(/([0-9\.]+)\s*(?:%|percent)\s*of\s*([0-9\.]+)/i);
      if (pctMatch) {
        const pct = parseFloat(pctMatch[1]);
        const total = parseFloat(pctMatch[2]);
        const res = (pct / 100) * total;
        return {
          type: 'math',
          expression: `${pct}% of ${total}`,
          result: `${res.toLocaleString()}`
        };
      }

      // Safe arithmetic evaluator using sanitized tokens
      if (/[0-9]/.test(clean) && /[\+\-\*\/\^\%]/.test(clean)) {
        // Sanitize strictly to math symbols
        const sanitized = clean.replace(/[^0-9\+\-\*\/\.\(\)\^]/g, '');
        if (!sanitized) return null;
        try {
          // Replace ^ with ** for power
          const parsed = sanitized.replace(/\^/g, '**');
          // Safe evaluation using Function
          const result = Function(`"use strict"; return (${parsed})`)();
          if (typeof result === 'number' && !isNaN(result) && isFinite(result)) {
            return {
              type: 'math',
              expression: sanitized,
              result: Number.isInteger(result) ? result.toLocaleString() : result.toFixed(3).replace(/\.?0+$/, '')
            };
          }
        } catch (e) {
          return null;
        }
      }
      return null;
    },

    // 3.2 Unit conversions
    evaluateConversion(input) {
      const str = input.toLowerCase()
        .replace(/\b(convert|how many|calculate|into)\b|\?/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const match = str.match(/([0-9\.]+)\s*([a-z]+)\s*(?:to|in|into)?\s*([a-z]+)/i);
      if (!match) return null;

      const val = parseFloat(match[1]);
      const from = match[2].trim();
      const to = match[3].trim();
      if (isNaN(val)) return null;

      // Digital units (bytes, KB, MB, GB, TB)
      const dataUnits = {
        'byte': 1, 'bytes': 1, 'b': 1,
        'kb': 1024, 'kilobyte': 1024, 'kilobytes': 1024,
        'mb': 1024 ** 2, 'megabyte': 1024 ** 2, 'megabytes': 1024 ** 2,
        'gb': 1024 ** 3, 'gigabyte': 1024 ** 3, 'gigabytes': 1024 ** 3,
        'tb': 1024 ** 4, 'terabyte': 1024 ** 4, 'terabytes': 1024 ** 4
      };

      if (dataUnits[from] && dataUnits[to]) {
        const bytes = val * dataUnits[from];
        const converted = bytes / dataUnits[to];
        return {
          type: 'conversion',
          from: `${val} ${from.toUpperCase()}`,
          to: `${converted.toFixed(4).replace(/\.?0+$/, '')} ${to.toUpperCase()}`
        };
      }

      // Time units (seconds, minutes, hours, days, weeks)
      const timeUnits = {
        'sec': 1, 'second': 1, 'seconds': 1, 's': 1,
        'min': 60, 'minute': 60, 'minutes': 60, 'm': 60,
        'hour': 3600, 'hours': 3600, 'hr': 3600, 'hrs': 3600, 'h': 3600,
        'day': 86400, 'days': 86400, 'd': 86400,
        'week': 604800, 'weeks': 604800, 'w': 604800
      };

      if (timeUnits[from] && timeUnits[to]) {
        const secs = val * timeUnits[from];
        const converted = secs / timeUnits[to];
        return {
          type: 'conversion',
          from: `${val} ${from}`,
          to: `${converted.toFixed(3).replace(/\.?0+$/, '')} ${to}`
        };
      }

      // Metric distance (meters, kilometers)
      const distUnits = {
        'm': 1, 'meter': 1, 'meters': 1,
        'km': 1000, 'kilometer': 1000, 'kilometers': 1000,
        'cm': 0.01, 'centimeter': 0.01, 'centimeters': 0.01
      };

      if (distUnits[from] && distUnits[to]) {
        const m = val * distUnits[from];
        const converted = m / distUnits[to];
        return {
          type: 'conversion',
          from: `${val} ${from}`,
          to: `${converted.toFixed(3).replace(/\.?0+$/, '')} ${to}`
        };
      }

      return null;
    },

    // 3.3 Text utility tasks
    evaluateTextTask(input) {
      const lower = input.toLowerCase();

      // Word count
      if (lower.startsWith('count words') || lower.startsWith('word count') || lower.includes('how many words')) {
        const text = input.replace(/count words[:\s]*|word count[:\s]*|how many words in[:\s]*/i, '').trim();
        const words = text.split(/\s+/).filter(w => w.length > 0);
        return {
          type: 'text_utility',
          action: 'Word Count Analysis',
          result: `Word Count: ${words.length} words | Character Count: ${text.length} characters (with spaces).`
        };
      }

      // Sentence shortener / condenser
      if (lower.startsWith('shorten') || lower.startsWith('make this shorter') || lower.startsWith('condense')) {
        const text = input.replace(/shorten[:\s]*|make this shorter[:\s]*|condense[:\s]*/i, '').trim();
        if (text) {
          // Remove filler words
          const condensed = text
            .replace(/\b(in order to|due to the fact that|at this point in time|it is important to note that|basically|actually)\b/gi, '')
            .replace(/\s+/g, ' ').trim();
          return {
            type: 'text_utility',
            action: 'Condensed Output',
            result: `Condensed: "${condensed}"`
          };
        }
      }

      // Project launch checklist
      if (lower.includes('checklist') || lower.includes('launch steps')) {
        return {
          type: 'text_utility',
          action: 'Production Web Launch Protocol',
          result: `PROJECT LAUNCH CHECKLIST:\n1. Architecture Sign-off: Scope & wireframes locked.\n2. Design System: Typographic scale, palettes, and high-fidelity prototype approved.\n3. Frontend Build: Clean semantic HTML5, fluid clamp() CSS, zero framework bloat.\n4. Performance Audit: WebP assets, lazy loading, 95+ Core Web Vitals score.\n5. SEO & Social: JSON-LD schema, OpenGraph tags, sitemap.xml, robots.txt.\n6. Edge Launch: SSL certificate, global CDN deployment, DNS routing verified.`
        };
      }

      // Project brief generator
      if (lower.includes('brief') || lower.includes('project outline')) {
        return {
          type: 'text_utility',
          action: 'Project Brief Framework',
          result: `PROJECT BRIEF SPECIFICATION:\n• Business Objective: [What core problem does the website solve?]\n• Target Audience: [Who are your primary visitors or buyers?]\n• Key Deliverables: [Landing page, 5-page platform, or custom flagship?]\n• Design Aesthetic: [Minimalist, luxury editorial, or dark cybernetic?]\n• Allocated Budget: [₹15k Starter, ₹30k Business, or ₹50k+ Flagship]\n• Target Launch: [Desired delivery date in 1-3 weeks]\n\nTransmit these 6 items directly to Mithesh on WhatsApp at +91 78924 94411 to initiate development.`
        };
      }

      return null;
    }
  };

  // ────────────────────────────────────────────────────────────
  // 4. WEBSITE COMMAND REGISTRY
  // ────────────────────────────────────────────────────────────
  const AmexoCommandRegistry = [
    {
      id: "cmd_work",
      triggers: ["open work", "show work", "show me work", "go to work", "projects", "show projects", "portfolio", "view portfolio", "client archives"],
      action: () => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('work');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return "NAVIGATING TO MODULE: [02_CLASSIFIED_SYSTEM_ARCHIVES]";
      }
    },
    {
      id: "cmd_services",
      triggers: ["open services", "show services", "services", "capabilities"],
      action: () => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('services');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return "NAVIGATING TO MODULE: [03_SYSTEM_CAPABILITIES]";
      }
    },
    {
      id: "cmd_about",
      triggers: ["open about", "about mithesh", "operator dossier"],
      action: () => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('about');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return "NAVIGATING TO MODULE: [01_CLASSIFIED_PERSONNEL_RECORD]";
      }
    },
    {
      id: "cmd_process",
      triggers: ["open process", "pipeline", "computational pipeline", "workflow"],
      action: () => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('process');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return "NAVIGATING TO MODULE: [04_COMPUTATIONAL_PIPELINE]";
      }
    },
    {
      id: "cmd_pricing",
      triggers: ["open pricing", "pricing", "pricing tiers", "config", "configuration"],
      action: () => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('pricing');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return "NAVIGATING TO MODULE: [05_SYSTEM_CONFIGURATION]";
      }
    },
    {
      id: "cmd_contact",
      triggers: ["open contact", "contact", "hire", "hire mithesh", "comm link", "get in touch", "book project"],
      action: () => {
        if (typeof document !== 'undefined') {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
        return "NAVIGATING TO MODULE: [07_SECURE_COMMUNICATION]";
      }
    },
    {
      id: "cmd_theme_red",
      triggers: ["switch to red mode", "activate red mode", "red mode", "critical mode", "enable red", "critical alert", "emergency mode"],
      action: () => {
        if (typeof document !== 'undefined') {
          const btn = document.getElementById('btn-mode-critical');
          if (btn) btn.click();
        }
        return "SYSTEM STATE OVERRIDE: CRITICAL RED MODE ENGAGED.";
      }
    },
    {
      id: "cmd_theme_green",
      triggers: ["switch to green mode", "activate green mode", "green mode", "reactor mode", "enable green", "normal mode", "reactor stable"],
      action: () => {
        if (typeof document !== 'undefined') {
          const btn = document.getElementById('btn-mode-reactor');
          if (btn) btn.click();
        }
        return "SYSTEM STATE RESTORED: REACTOR ONLINE GREEN SPECTRUM ACTIVE.";
      }
    },
    {
      id: "cmd_status",
      triggers: ["status", "system status", "diagnostics", "are you online", "are you working", "telemetry status"],
      action: () => {
        const mode = typeof document !== 'undefined' ? (document.documentElement.getAttribute('data-mode') || 'reactor') : 'reactor';
        return `AMEXO SYSTEM TELEMETRY:\nCORE STATUS:       ONLINE // NOMINAL\nOPERATING MODE:    ${mode.toUpperCase()}\nKNOWLEDGE ENGINE:  READY (1,000 VERIFIED ENTRIES)\nTASK PROCESSOR:    READY\nMEMORY BUFFER:     ACTIVE\nSECURITY LAYER:    ENFORCED // ZERO HALLUCINATIONS`;
      }
    }
  ];

  // ────────────────────────────────────────────────────────────
  // 5. NLP MATCHING ENGINE
  // ────────────────────────────────────────────────────────────
  class AmexoEngine {
    constructor(knowledgeBase = []) {
      this.knowledgeBase = knowledgeBase;
      this.memory = new AmexoMemory(20);
      this.index = this.buildIndex(knowledgeBase);
    }

    buildIndex(kb) {
      const keywordMap = new Map();
      kb.forEach(entry => {
        entry.keywords.forEach(kw => {
          const normKw = SYNONYMS[kw.toLowerCase()] || kw.toLowerCase();
          if (!keywordMap.has(normKw)) keywordMap.set(normKw, []);
          keywordMap.get(normKw).push(entry);
        });
      });
      return { keywordMap };
    }

    matchQuestion(input) {
      if (!input || !this.knowledgeBase || this.knowledgeBase.length === 0) return null;
      const normalizedInput = normalizeText(input);
      const inputTokens = tokenize(normalizedInput);
      const inputKeywords = new Set(extractKeywords(inputTokens));
      const recentContext = this.memory.getRecentContext();

      let bestMatch = null;
      let highestScore = 0;

      for (let i = 0; i < this.knowledgeBase.length; i++) {
        const entry = this.knowledgeBase[i];
        let score = 0;

        // 1. Exact or variation string comparison
        let bestVarScore = 0;
        const normPrimary = normalizeText(entry.question);
        if (normalizedInput === normPrimary) {
          bestVarScore = 1.0;
          score += 1.0;
        } else {
          // Check variations
          entry.variations.forEach(v => {
            const normV = normalizeText(v);
            if (normalizedInput === normV) {
              bestVarScore = Math.max(bestVarScore, 0.95);
            } else {
              const sim = similarityRatio(normalizedInput, normV);
              bestVarScore = Math.max(bestVarScore, sim * 0.85);
            }
          });
          score += bestVarScore;
        }

        // 2. Keyword overlap (Jaccard similarity)
        const entryKwSet = new Set(entry.keywords.map(k => SYNONYMS[k.toLowerCase()] || k.toLowerCase()));
        const kwSim = jaccardSimilarity(inputKeywords, entryKwSet);
        score += kwSim * 0.45;

        // 3. Category contextual continuity bonus
        if (recentContext.lastCategory && entry.category === recentContext.lastCategory) {
          score += 0.08;
        }

        // Only consider matches with meaningful similarity or strong keyword alignment
        if (bestVarScore >= 0.42 || kwSim >= 0.45) {
          // Normalize score between 0.0 and 1.0
          const finalScore = Math.min(1.0, score);
          if (finalScore > highestScore) {
            highestScore = finalScore;
            bestMatch = {
              entry,
              score: finalScore
            };
          }
        }
      }

      return bestMatch;
    }

    // Resolves pronouns based on conversation history
    resolveContextualInput(input) {
      let resolved = input;
      const ctx = this.memory.getRecentContext();
      const lower = input.toLowerCase();

      if (ctx.lastTopic || ctx.lastCategory) {
        if (lower.includes('that') || lower.includes('which one') || lower.includes('this')) {
          if (ctx.lastCategory === 'services' && lower.includes('cost')) {
            resolved += ' for web services';
          } else if (ctx.lastProject) {
            resolved += ` ${ctx.lastProject}`;
          }
        }
      }
      return resolved;
    }

    // Master processor pipeline
    processQuery(rawInput) {
      const input = rawInput.trim();
      if (!input) return null;

      // 1. Check for commands
      const lowerInput = input.toLowerCase();
      for (const cmd of AmexoCommandRegistry) {
        if (cmd.triggers.some(trig => lowerInput === trig || lowerInput.startsWith(trig))) {
          const actionMsg = cmd.action();
          this.memory.addMessage('user', input);
          this.memory.addMessage('assistant', actionMsg, { type: 'command', commandId: cmd.id });
          return {
            mode: 'command',
            tool: cmd.id,
            result: actionMsg,
            reply: actionMsg,
            confidence: 1.0
          };
        }
      }

      // 2. Check for deterministic math calculations
      const mathTask = AmexoTaskEngine.evaluateMath(input);
      if (mathTask) {
        const reply = `Mathematical computation verified:\n${mathTask.expression} = ${mathTask.result}`;
        this.memory.addMessage('user', input);
        this.memory.addMessage('assistant', reply, { type: 'math' });
        return {
          mode: 'task',
          tool: 'calculate',
          result: `${mathTask.expression} = ${mathTask.result}`,
          reply,
          confidence: 1.0
        };
      }

      // 3. Check for unit conversions
      const convTask = AmexoTaskEngine.evaluateConversion(input);
      if (convTask) {
        const reply = `Unit conversion complete:\n${convTask.from} = ${convTask.to}`;
        this.memory.addMessage('user', input);
        this.memory.addMessage('assistant', reply, { type: 'conversion' });
        return {
          mode: 'task',
          tool: 'unit_conversion',
          result: `${convTask.from} → ${convTask.to}`,
          reply,
          confidence: 1.0
        };
      }

      // 4. Check for text utility tasks
      const textTask = AmexoTaskEngine.evaluateTextTask(input);
      if (textTask) {
        this.memory.addMessage('user', input);
        this.memory.addMessage('assistant', textTask.result, { type: 'text_utility' });
        return {
          mode: 'task',
          tool: textTask.action,
          result: textTask.action,
          reply: textTask.result,
          confidence: 1.0
        };
      }

      // 5. Knowledge base matching with contextual resolution
      const contextualInput = this.resolveContextualInput(input);
      const match = this.matchQuestion(contextualInput);

      if (match && match.score >= 0.55) {
        const entry = match.entry;
        this.memory.addMessage('user', input);
        this.memory.addMessage('assistant', entry.answer, {
          category: entry.category,
          topic: entry.question
        });

        return {
          mode: 'knowledge',
          entry,
          confidence: match.score,
          reply: entry.answer,
          relatedQuestions: entry.relatedQuestions || []
        };
      }

      // 6. Zero-hallucination fallback for out-of-domain queries
      this.memory.addMessage('user', input);
      const isMitheshRelated = /mithesh|developer|he|him|founder|author|creator/i.test(input);
      let fallbackReply = '';

      if (isMitheshRelated) {
        fallbackReply = "I don't have verified information about that in my current AMEXO dataset. For specific or unlisted inquiries, reach out directly to Mithesh on WhatsApp at +91 78924 94411 or email m.mitheshpriyan11@gmail.com.";
      } else {
        fallbackReply = "Query received. That query is outside my verified local knowledge base. Would you like to explore Mithesh's client projects, review service capabilities, or transmit a custom project brief?";
      }

      this.memory.addMessage('assistant', fallbackReply, { type: 'fallback' });
      return {
        mode: 'unknown',
        confidence: match ? match.score : 0,
        reply: fallbackReply,
        suggestedOptions: [
          "Who is Mithesh?",
          "Show me your work",
          "What services do you offer?",
          "How much does a website cost?"
        ]
      };
    }
  }

  // Export engine
  root.AmexoMemory = AmexoMemory;
  root.AmexoTaskEngine = AmexoTaskEngine;
  root.AmexoCommandRegistry = AmexoCommandRegistry;
  root.AmexoEngine = AmexoEngine;

  // Instantiate singleton once knowledge base is loaded
  root.initAmexoEngine = function() {
    const kb = root.AMEXO_KNOWLEDGE || [];
    root.amexoInstance = new AmexoEngine(kb);
    return root.amexoInstance;
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      AmexoMemory,
      AmexoTaskEngine,
      AmexoCommandRegistry,
      AmexoEngine
    };
  }

})(typeof window !== 'undefined' ? window : this);
