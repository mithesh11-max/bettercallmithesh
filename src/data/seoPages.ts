export const SITE_URL = 'https://bettercallmithesh.vercel.app';

export interface SeoSectionBlock {
  h2: string;
  intro: string;
  points: {
    h3: string;
    detail: string;
  }[];
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoPageData {
  slug: string;
  route: string;
  title: string;
  metaDescription: string;
  breadcrumbLabel: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  summary: string;
  serviceType: string;
  startingPrice: string;
  typicalTimeline: string;
  deliverables: string[];
  sections: SeoSectionBlock[];
  projectIds: string[];
  faqs: SeoFaqItem[];
  relatedSlugs: string[];
  whatsappMessage: string;
}

export const SEO_PAGES: SeoPageData[] = [
  {
    slug: 'website-development',
    route: '/website-development',
    title: 'Website Development Services in India | Better Call Mithesh',
    metaDescription:
      'Custom website development with React, TypeScript, and modern frontend architecture. Fast, responsive websites built directly by Mithesh Priyan M in Bengaluru.',
    breadcrumbLabel: 'Website Development',
    eyebrow: '01 · Engineering & Build',
    h1: 'CUSTOM WEBSITE',
    h1Accent: 'development.',
    summary:
      'Hand-written React, TypeScript, and modern frontend websites built for speed, mobile clarity, and direct business enquiries — never bloated page builders.',
    serviceType: 'Website Development',
    startingPrice: '₹8,000+',
    typicalTimeline: '5–14 days',
    deliverables: [
      'Clean React / TypeScript or static HTML architecture',
      'Mobile-first responsive layout across 320px+ screens',
      'Fast asset loading, semantic HTML5, and edge hosting setup',
      'Direct WhatsApp, call, and email lead capture flows',
    ],
    sections: [
      {
        h2: 'What gets built for your business',
        intro: 'Every codebase is written from scratch around your brand goals and customer journey.',
        points: [
          {
            h3: 'Production Frontend Architecture',
            detail:
              'Type-safe components, clean CSS, and optimised bundles that load fast even on mobile data.',
          },
          {
            h3: 'Conversion-Ready Structure',
            detail:
              'Clear service breakdowns, proof of work, and instant WhatsApp or email enquiry paths.',
          },
          {
            h3: 'Zero Middlemen',
            detail:
              'You work directly with the developer designing, coding, testing, and launching your site.',
          },
        ],
      },
      {
        h2: 'Who this suits',
        intro: 'Ideal for startups, clinics, academies, manufacturers, and growing Indian businesses.',
        points: [
          {
            h3: 'Startups & Founders',
            detail: 'Launch-ready product and brand platforms built to win early trust.',
          },
          {
            h3: 'Local & National Businesses',
            detail: 'Structured multi-page websites that turn Google and social traffic into calls.',
          },
        ],
      },
    ],
    projectIds: ['rs-precision-shafts', 'home-studios', 'liyas-vet-clinic'],
    faqs: [
      {
        question: 'How much does custom website development cost?',
        answer:
          'Landing platforms start at ₹8,000+ (was ₹15,000), multi-page business websites start at ₹11,000+ (was ₹18,000), and custom interactive/AI builds start at ₹39,000+ depending on scope.',
      },
      {
        question: 'Do you use WordPress templates or custom code?',
        answer:
          'Every project is hand-coded using React, TypeScript, Tailwind CSS, GSAP, Framer Motion, or clean static HTML/CSS/JS for maximum speed and design control.',
      },
      {
        question: 'How long does it take to launch a website?',
        answer:
          'Single-page landing websites typically ship in 5–7 days, while complete multi-page company websites ship in 10–14 days.',
      },
    ],
    relatedSlugs: ['website-design', 'business-websites', 'freelance-web-developer-bangalore'],
    whatsappMessage:
      "Hi Mithesh, I'm looking for custom website development services. Let's discuss my project.",
  },
  {
    slug: 'website-design',
    route: '/website-design',
    title: 'Creative & Custom Website Design | Better Call Mithesh',
    metaDescription:
      'Editorial, modern, and minimal website design crafted to make your brand look authoritative. Custom art direction by Mithesh Priyan M.',
    breadcrumbLabel: 'Website Design',
    eyebrow: '02 · Art Direction & Visual Identity',
    h1: 'EDITORIAL WEBSITE',
    h1Accent: 'design.',
    summary:
      'Distinctive typography, intentional whitespace, and bespoke layout systems designed so your business never looks like a generic template.',
    serviceType: 'Website Design',
    startingPrice: '₹8,000+',
    typicalTimeline: '5–14 days',
    deliverables: [
      'Custom layout grid and typographic hierarchy',
      'Brand-aligned colour palette and visual direction',
      'Responsive desktop, tablet, and mobile design',
      'Interactive states and cohesive component polish',
    ],
    sections: [
      {
        h2: 'Designed to stand apart',
        intro: 'First impressions happen in seconds — your site should signal craft before a word is read.',
        points: [
          {
            h3: 'Bespoke Visual Language',
            detail:
              'Whether dark and expressive for a tattoo studio or calm and warm for a clinic, every palette fits the industry.',
          },
          {
            h3: 'Sharp Hierarchy & Readability',
            detail:
              'Large statement headlines paired with clean scanning paths so visitors find pricing and contact details effortlessly.',
          },
        ],
      },
    ],
    projectIds: ['imitation-tattoo-studio', 'in-design-fabrics', 'chandnis-academy'],
    faqs: [
      {
        question: 'Can you handle both design and development together?',
        answer:
          'Yes. Mithesh designs and codes the entire website end-to-end so nothing gets lost between Figma and production.',
      },
      {
        question: 'What design styles can you create?',
        answer:
          'Minimalist editorial, luxury product catalogues, bold studio showcases, clean healthcare interfaces, and corporate brand platforms.',
      },
    ],
    relatedSlugs: ['ui-ux-design', 'website-animation', 'website-development'],
    whatsappMessage:
      "Hi Mithesh, I'd like to discuss custom website design for my brand.",
  },
  {
    slug: 'business-websites',
    route: '/business-websites',
    title: 'Business & Company Website Development | Better Call Mithesh',
    metaDescription:
      'Complete websites for small businesses, startups, clinics, academies, manufacturers, and service brands. Multi-page builds starting at ₹11,000+.',
    breadcrumbLabel: 'Business Websites',
    eyebrow: '03 · Industry & SME Platforms',
    h1: 'HIGH-TRUST BUSINESS',
    h1Accent: 'websites.',
    summary:
      'Multi-page company websites built for clinics, academies, manufacturers, interior studios, restaurants, and local businesses ready to win stronger clients.',
    serviceType: 'Business Website Development',
    startingPrice: '₹11,000+',
    typicalTimeline: '10–14 days',
    deliverables: [
      'Multi-page site (Home, About, Services, Work, Contact)',
      'Industry-tailored trust signals and clear service menus',
      'WhatsApp, phone, and email lead capture',
      'Local SEO structure and fast mobile performance',
    ],
    sections: [
      {
        h2: 'Built across diverse industries',
        intro: 'Proven across manufacturing, healthcare, veterinary care, education, architecture, and legal advisory.',
        points: [
          {
            h3: 'Clinics, Academies & Local Services',
            detail:
              'Clear programme or treatment pages, location visibility, and one-tap appointment enquiries.',
          },
          {
            h3: 'Manufacturers, Agencies & Studios',
            detail:
              'Product catalogues, 3D/visual showcases, and B2B credibility that supports higher-value deals.',
          },
          {
            h3: 'Startups & Entrepreneurs',
            detail:
              'Clean positioning that explains what you do, who it helps, and how to work with you fast.',
          },
        ],
      },
    ],
    projectIds: ['rs-precision-shafts', 'ismile-dental-care', 'chandnis-academy', 'liyas-vet-clinic'],
    faqs: [
      {
        question: 'What is included in the Business package?',
        answer:
          'A complete multi-page website starting at ₹11,000+ (discounted from ₹18,000), including custom creative direction, services/portfolio pages, SEO architecture, and 10–14 day delivery.',
      },
      {
        question: 'Can you build websites for clinics, schools, or restaurants?',
        answer:
          'Yes — every site is structured specifically around how customers in your industry browse, compare, and book.',
      },
    ],
    relatedSlugs: ['website-development', 'seo-friendly-websites', 'freelance-web-developer-bangalore'],
    whatsappMessage:
      "Hi Mithesh, I need a complete business website. Let's discuss the Business package (₹11,000+).",
  },
  {
    slug: 'landing-page-development',
    route: '/landing-page-development',
    title: 'High-Converting Landing Page Development | Better Call Mithesh',
    metaDescription:
      'Single-page landing websites with custom interactions, fast loading, and direct WhatsApp/lead conversion. Ships in 5–7 days starting at ₹8,000+.',
    breadcrumbLabel: 'Landing Page Development',
    eyebrow: '04 · Fast Launch & Conversion',
    h1: 'HIGH-IMPACT LANDING',
    h1Accent: 'pages.',
    summary:
      'Focused single-page websites engineered to present one offer clearly, build instant credibility, and drive WhatsApp or email enquiries in 5–7 days.',
    serviceType: 'Landing Page Development',
    startingPrice: '₹8,000+',
    typicalTimeline: '5–7 days',
    deliverables: [
      'Custom single-page layout with clear narrative flow',
      'Sharp mobile responsiveness and micro-interactions',
      'Direct WhatsApp, phone, and enquiry routing',
      'Fast launch and domain connection',
    ],
    sections: [
      {
        h2: 'Built for speed and clarity',
        intro: 'When you need a strong digital presence quickly without sacrificing visual craft.',
        points: [
          {
            h3: '5–7 Day Turnaround',
            detail: 'From brief and direction to live deployment in one focused sprint.',
          },
          {
            h3: 'Ad & Campaign Ready',
            detail: 'Lightweight pages designed to load fast from Instagram, Google Ads, or WhatsApp shares.',
          },
        ],
      },
    ],
    projectIds: ['bamboo-brook', 'home-studios', 'imitation-tattoo-studio'],
    faqs: [
      {
        question: 'How fast can you deliver a landing page?',
        answer: 'Starter landing pages are typically completed and deployed within 5–7 days.',
      },
      {
        question: 'What is the starting price for a landing page?',
        answer: 'The Starter Landing Platform starts at ₹8,000+ (discounted from ₹15,000).',
      },
    ],
    relatedSlugs: ['website-design', 'website-animation', 'business-websites'],
    whatsappMessage:
      "Hi Mithesh, I'd like to build a landing page (Starter package ₹8,000+).",
  },
  {
    slug: 'ecommerce-website-development',
    route: '/ecommerce-website-development',
    title: 'E-Commerce & Product Catalogue Websites | Better Call Mithesh',
    metaDescription:
      'Custom e-commerce storefronts, product catalogues, and luxury brand showcases designed to present products cleanly and convert visitors.',
    breadcrumbLabel: 'E-Commerce Websites',
    eyebrow: '05 · Commerce & Catalogues',
    h1: 'ONLINE STORES &',
    h1Accent: 'catalogues.',
    summary:
      'Product catalogues, fashion and textile showcases, and custom business storefronts designed to highlight product detail and drive direct orders.',
    serviceType: 'E-Commerce Website Development',
    startingPrice: '₹11,000+',
    typicalTimeline: '10–14 days',
    deliverables: [
      'Product category filtering and clean detail views',
      'Mobile-friendly browsing and high-clarity product imagery',
      'Direct WhatsApp order or store enquiry integration',
      'Performance optimisation for image-heavy catalogues',
    ],
    sections: [
      {
        h2: 'Showcase products without clutter',
        intro: 'Designed for fashion brands, textile houses, and industrial catalogues.',
        points: [
          {
            h3: 'Luxury & Retail Product Flows',
            detail: 'Clean typography and generous spacing so fabrics, materials, and SKUs stand out.',
          },
          {
            h3: 'Direct Order & Enquiry Paths',
            detail: 'Frictionless WhatsApp product enquiries or cart checkout tailored to how Indian buyers shop.',
          },
        ],
      },
    ],
    projectIds: ['in-design-fabrics', 'bamboo-brook', 'rs-precision-shafts'],
    faqs: [
      {
        question: 'Can you build a product catalogue with WhatsApp ordering?',
        answer:
          'Yes — whether you need a streamlined catalogue with pre-filled WhatsApp product enquiries or a custom storefront layout, it can be scoped cleanly.',
      },
      {
        question: 'Do e-commerce builds work smoothly on mobile phones?',
        answer:
          'Yes. Every catalogue grid, image frame, and action bar is tested for thumb-friendly mobile browsing.',
      },
    ],
    relatedSlugs: ['business-websites', 'website-design', 'seo-friendly-websites'],
    whatsappMessage:
      "Hi Mithesh, I want to build an e-commerce site or product catalogue. Let's discuss scope.",
  },
  {
    slug: 'website-redesign',
    route: '/website-redesign',
    title: 'Website Redesign & Modernization Services | Better Call Mithesh',
    metaDescription:
      'Upgrade an outdated, slow, or generic website into a fast, modern, mobile-friendly experience that reflects the real quality of your business.',
    breadcrumbLabel: 'Website Redesign',
    eyebrow: '06 · Refresh & Upgrade',
    h1: 'STRATEGIC WEBSITE',
    h1Accent: 'redesign.',
    summary:
      'Turn an outdated or slow website into a modern, credible, mobile-first digital experience without losing your existing domain or search equity.',
    serviceType: 'Website Redesign Services',
    startingPrice: '₹11,000+',
    typicalTimeline: '10–14 days',
    deliverables: [
      'Complete visual & typographic overhaul',
      'Mobile layout rebuild with fast loading assets',
      'Clean URL mapping, meta tags, and SEO preservation',
      'Modern interactions and clearer calls to action',
    ],
    sections: [
      {
        h2: 'When a redesign pays for itself',
        intro: 'Your business grew, but your website still looks three years behind.',
        points: [
          {
            h3: 'Fix Mobile & Speed Bottlenecks',
            detail: 'Replace heavy templates with lean frontend code that renders cleanly on every phone.',
          },
          {
            h3: 'Elevate Brand Perception',
            detail: 'Move from generic stock layouts to art-directed typography and clear proof of work.',
          },
        ],
      },
    ],
    projectIds: ['ismile-dental-care', 'nayak-associates', 'rs-precision-shafts'],
    faqs: [
      {
        question: 'Will redesigning my website hurt my existing Google rankings?',
        answer:
          'No — clean semantic markup, preserved/redirected URLs, proper canonicals, and faster Core Web Vitals typically strengthen organic performance.',
      },
      {
        question: 'How do we start a website redesign?',
        answer:
          'Send your current website URL on WhatsApp (+91 78924 94411) and share what feels outdated or missing.',
      },
    ],
    relatedSlugs: ['website-design', 'seo-friendly-websites', 'website-development'],
    whatsappMessage:
      "Hi Mithesh, I'd like to redesign my existing website. Here's what I'm looking to improve:",
  },
  {
    slug: 'ui-ux-design',
    route: '/ui-ux-design',
    title: 'UI/UX Design & Frontend Systems | Better Call Mithesh',
    metaDescription:
      'User-centred UI/UX design, clear navigation architecture, and responsive design systems crafted for web applications and brand sites.',
    breadcrumbLabel: 'UI/UX Design',
    eyebrow: '07 · Structure & Usability',
    h1: 'THOUGHTFUL UI/UX',
    h1Accent: 'systems.',
    summary:
      'Clean information architecture, intuitive navigation, and responsive component systems built so visitors always know where to go and what to do next.',
    serviceType: 'UI/UX Design Services',
    startingPrice: '₹11,000+',
    typicalTimeline: '7–14 days',
    deliverables: [
      'Information hierarchy and user journey mapping',
      'Accessible keyboard, focus, and touch-friendly controls',
      'Consistent spacing, contrast, and typography tokens',
      'Interactive prototypes shipped directly in production code',
    ],
    sections: [
      {
        h2: 'Clarity meets craft',
        intro: 'Good UX removes friction before adding visual flair.',
        points: [
          {
            h3: 'Mobile-First Ergonomics',
            detail: 'Thumb-friendly CTAs, crisp form inputs, and readable hierarchy on compact screens.',
          },
          {
            h3: 'Scalable Design Systems',
            detail: 'Reusable components that keep multi-page sites cohesive as your business adds new offerings.',
          },
        ],
      },
    ],
    projectIds: ['chandnis-academy', 'liyas-vet-clinic', 'ismile-dental-care'],
    faqs: [
      {
        question: 'Do you design both desktop and mobile views separately?',
        answer:
          'Yes — mobile layouts receive dedicated structural and typographic decisions rather than simply shrinking desktop blocks.',
      },
    ],
    relatedSlugs: ['website-design', 'website-animation', 'website-development'],
    whatsappMessage:
      "Hi Mithesh, I'm interested in UI/UX design and frontend architecture for my website.",
  },
  {
    slug: 'website-animation',
    route: '/website-animation',
    title: 'Interactive Web & Scroll Animation Services | Better Call Mithesh',
    metaDescription:
      'Award-inspired GSAP ScrollTrigger animations, Framer Motion transitions, interactive Canvas visuals, and magnetic micro-interactions.',
    breadcrumbLabel: 'Website Animation',
    eyebrow: '08 · Motion & Interactivity',
    h1: 'INTERACTIVE MOTION &',
    h1Accent: 'scroll.',
    summary:
      'Purposeful GSAP ScrollTrigger choreography, Framer Motion transitions, Canvas visuals, and tactile micro-interactions that work smoothly on desktop and mobile.',
    serviceType: 'Website Animation & Interactive Experiences',
    startingPrice: '₹39,000+',
    typicalTimeline: '2–3 weeks',
    deliverables: [
      'GSAP ScrollTrigger timelines and scroll-linked parallax',
      'Split-text masked reveals and image curtain transitions',
      'Interactive Canvas / cursor-reactive hero compositions',
      'Reduced-motion support and 60fps GPU-composited animations',
    ],
    sections: [
      {
        h2: 'Motion with purpose',
        intro: 'Animation should guide attention and elevate brand feel — never slow down the browser.',
        points: [
          {
            h3: 'Desktop & Mobile Parity',
            detail: 'Every scroll reveal, timeline scrub, and tactile interaction is tuned for touch devices too.',
          },
          {
            h3: 'GPU-Composited Performance',
            detail: 'Built around transform, opacity, and clip-path for smooth frame rates across phones and laptops.',
          },
        ],
      },
    ],
    projectIds: ['bamboo-brook', 'home-studios', 'imitation-tattoo-studio'],
    faqs: [
      {
        question: 'Do scroll animations slow down the website on phones?',
        answer:
          'No — animations use lightweight CSS/transform properties, intersection thresholds tuned for mobile viewports, and respect prefers-reduced-motion.',
      },
      {
        question: 'Which package includes advanced motion or AI?',
        answer:
          'The Enterprise Custom Digital Experience (starting at ₹39,000+) includes bespoke motion choreography, Canvas/3D visuals where appropriate, and custom AI chatbot integration.',
      },
    ],
    relatedSlugs: ['website-design', 'ui-ux-design', 'website-development'],
    whatsappMessage:
      "Hi Mithesh, I want an interactive animated website experience (Enterprise ₹39,000+).",
  },
  {
    slug: 'seo-friendly-websites',
    route: '/seo-friendly-websites',
    title: 'SEO-Friendly Website Development & Optimization | Better Call Mithesh',
    metaDescription:
      'Clean semantic HTML5, fast Core Web Vitals, structured JSON-LD schema, sitemaps, and technical SEO foundations built right into your website.',
    breadcrumbLabel: 'SEO-Friendly Websites',
    eyebrow: '09 · Speed & Search Visibility',
    h1: 'SEO-READY WEB',
    h1Accent: 'architecture.',
    summary:
      'Clean semantic HTML5, structured JSON-LD schema, descriptive metadata, XML sitemaps, and Core Web Vitals speed built in from day one.',
    serviceType: 'SEO-Friendly Website Development',
    startingPrice: '₹11,000+',
    typicalTimeline: '10–14 days',
    deliverables: [
      'Semantic HTML5 heading hierarchy and clean URLs',
      'Canonical tags, XML sitemap, and robots.txt',
      'Schema.org JSON-LD (Person, Service, BreadcrumbList, FAQPage)',
      'Lazy-loaded images and Core Web Vitals optimisation',
    ],
    sections: [
      {
        h2: 'Technical SEO built into the code',
        intro: 'Search visibility starts with clean structure, fast rendering, and genuine service pages.',
        points: [
          {
            h3: 'Crawlable Structure & Schema',
            detail: 'Unique titles, meta descriptions, breadcrumbs, and structured data on every service route.',
          },
          {
            h3: 'Google Search Console Ready',
            detail: 'Clean indexing hygiene, mobile-first layout compliance, and fast edge delivery on Vercel/Netlify.',
          },
        ],
      },
    ],
    projectIds: ['chandnis-academy', 'liyas-vet-clinic', 'rs-precision-shafts'],
    faqs: [
      {
        question: 'Is technical SEO included in your websites?',
        answer:
          'Yes — semantic headings, Open Graph/Twitter tags, canonicals, sitemaps, robots.txt, and JSON-LD schema are included in Business and Enterprise builds.',
      },
    ],
    relatedSlugs: ['business-websites', 'freelance-web-developer-bangalore', 'website-redesign'],
    whatsappMessage:
      "Hi Mithesh, I need a fast, SEO-friendly website for my business.",
  },
  {
    slug: 'freelance-web-developer-bangalore',
    route: '/freelance-web-developer-bangalore',
    title: 'Freelance Web Developer in Bangalore | Better Call Mithesh',
    metaDescription:
      'Hire an independent freelance web developer and designer in Bengaluru, India. Direct collaboration, agency-level craft, transparent pricing from ₹8,000+.',
    breadcrumbLabel: 'Bengaluru Developer',
    eyebrow: '10 · Bengaluru & India',
    h1: 'FREELANCE WEB DEVELOPER',
    h1Accent: 'bangalore.',
    summary:
      'Based in Bengaluru, India — working directly with local businesses across HSR Layout, Kothanur, and greater Bengaluru as well as startups and brands across India.',
    serviceType: 'Freelance Web Development in Bengaluru',
    startingPrice: '₹8,000+',
    typicalTimeline: '5–14 days',
    deliverables: [
      'Direct 1-on-1 collaboration with Mithesh Priyan M',
      'Proven across Bengaluru clinics, academies, studios, and builders',
      'Transparent INR packages with 5–14 day delivery',
      'Remote collaboration available across India',
    ],
    sections: [
      {
        h2: 'Local Bengaluru insight, international craft',
        intro: 'Nine real client platforms built for ambitious businesses in Bengaluru and beyond.',
        points: [
          {
            h3: 'Direct Builder, Zero Agency Markup',
            detail:
              'Talk directly to the person designing and coding your website — faster feedback, cleaner results, honest pricing.',
          },
          {
            h3: 'Proven Local Results',
            detail:
              'From HSR Layout coaching academies and Kothanur veterinary clinics to Bengaluru architecture studios and law practices.',
          },
        ],
      },
    ],
    projectIds: ['bamboo-brook', 'home-studios', 'chandnis-academy', 'liyas-vet-clinic'],
    faqs: [
      {
        question: 'Where in Bengaluru are you based and do you work remotely?',
        answer:
          'Mithesh is based in Bengaluru, India and works directly with Bengaluru businesses as well as clients across India via WhatsApp, calls, and screen-shares.',
      },
      {
        question: 'How do I hire you for a website project?',
        answer:
          'Message Mithesh directly on WhatsApp (+91 78924 94411) or email m.mitheshpriyan11@gmail.com with your business details and timeline.',
      },
    ],
    relatedSlugs: ['business-websites', 'website-development', 'landing-page-development'],
    whatsappMessage:
      "Hi Mithesh, I'm looking to hire a freelance web developer in Bangalore for my project.",
  },
];

export const SEO_PAGE_MAP: Record<string, SeoPageData> = Object.fromEntries(
  SEO_PAGES.map((page) => [page.slug, page])
);

export interface PopularSearchLink {
  label: string;
  slug: string;
}

export interface PopularSearchGroup {
  id: string;
  title: string;
  links: PopularSearchLink[];
}

export const POPULAR_SEARCH_GROUPS: PopularSearchGroup[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    links: [
      { label: 'Website Development Services', slug: 'website-development' },
      { label: 'Website Developer in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Freelance Web Developer in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Website Development in India', slug: 'website-development' },
      { label: 'Professional Website Development', slug: 'website-development' },
      { label: 'Custom Website Development', slug: 'website-development' },
      { label: 'Business Website Development', slug: 'business-websites' },
      { label: 'Website Development for Startups', slug: 'website-development' },
      { label: 'Website Development for Small Businesses', slug: 'business-websites' },
      { label: 'Affordable Website Development', slug: 'landing-page-development' },
      { label: 'Responsive Website Development', slug: 'ui-ux-design' },
      { label: 'Modern Website Development', slug: 'website-development' },
    ],
  },
  {
    id: 'website-design',
    title: 'Website Design',
    links: [
      { label: 'Website Designer in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Freelance Website Designer', slug: 'website-design' },
      { label: 'Creative Website Design', slug: 'website-design' },
      { label: 'Premium Website Design', slug: 'website-design' },
      { label: 'Modern Website Design', slug: 'website-design' },
      { label: 'Custom Website Design', slug: 'website-design' },
      { label: 'Professional Business Website Design', slug: 'business-websites' },
      { label: 'Corporate Website Design', slug: 'business-websites' },
      { label: 'Portfolio Website Design', slug: 'website-design' },
      { label: 'Minimal Website Design', slug: 'ui-ux-design' },
      { label: 'Interactive Website Design', slug: 'website-animation' },
      { label: 'Animated Website Design', slug: 'website-animation' },
    ],
  },
  {
    id: 'business-websites',
    title: 'Business Websites',
    links: [
      { label: 'Website for Small Business', slug: 'business-websites' },
      { label: 'Website for Local Businesses', slug: 'freelance-web-developer-bangalore' },
      { label: 'Website for Startups', slug: 'landing-page-development' },
      { label: 'Website for Entrepreneurs', slug: 'landing-page-development' },
      { label: 'Website for Agencies', slug: 'website-animation' },
      { label: 'Website for Restaurants', slug: 'business-websites' },
      { label: 'Website for Clinics', slug: 'business-websites' },
      { label: 'Website for Educational Institutions', slug: 'business-websites' },
      { label: 'Website for Interior Designers', slug: 'website-design' },
      { label: 'Website for Manufacturers', slug: 'business-websites' },
      { label: 'Website for Fashion Brands', slug: 'ecommerce-website-development' },
      { label: 'Website for Event Management Companies', slug: 'landing-page-development' },
    ],
  },
  {
    id: 'specialized-services',
    title: 'Specialized Services',
    links: [
      { label: 'Landing Page Development', slug: 'landing-page-development' },
      { label: 'E-commerce Website Development', slug: 'ecommerce-website-development' },
      { label: 'Portfolio Website Development', slug: 'website-design' },
      { label: 'Personal Branding Websites', slug: 'landing-page-development' },
      { label: 'Website Redesign Services', slug: 'website-redesign' },
      { label: 'UI/UX Design Services', slug: 'ui-ux-design' },
      { label: 'Frontend Development', slug: 'website-development' },
      { label: 'Interactive Web Experiences', slug: 'website-animation' },
      { label: 'Website Animation Services', slug: 'website-animation' },
      { label: 'SEO-Friendly Website Development', slug: 'seo-friendly-websites' },
      { label: 'Website Optimization', slug: 'seo-friendly-websites' },
      { label: 'Mobile-Friendly Website Development', slug: 'ui-ux-design' },
    ],
  },
  {
    id: 'location-based',
    title: 'Location-Based Searches',
    links: [
      { label: 'Website Developer in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Website Designer in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Freelance Web Developer in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Website Development Company in Bangalore', slug: 'freelance-web-developer-bangalore' },
      { label: 'Website Design Services in Bangalore', slug: 'website-design' },
      { label: 'Business Website Development in Bangalore', slug: 'business-websites' },
      { label: 'Website Redesign in Bangalore', slug: 'website-redesign' },
      { label: 'Landing Page Developer in Bangalore', slug: 'landing-page-development' },
      { label: 'E-commerce Website Developer in Bangalore', slug: 'ecommerce-website-development' },
      { label: 'Affordable Website Designer in Bangalore', slug: 'landing-page-development' },
      { label: 'Website Development in Karnataka', slug: 'freelance-web-developer-bangalore' },
      { label: 'Website Development in India', slug: 'website-development' },
      { label: 'Freelance Website Developer in India', slug: 'website-development' },
      { label: 'Remote Website Development Services in India', slug: 'website-development' },
    ],
  },
  {
    id: 'high-intent',
    title: 'High-Intent Searches',
    links: [
      { label: 'Hire a Freelance Web Developer', slug: 'freelance-web-developer-bangalore' },
      { label: 'Hire a Website Designer', slug: 'website-design' },
      { label: 'Get a Website for Your Business', slug: 'business-websites' },
      { label: 'Build a Professional Business Website', slug: 'business-websites' },
      { label: 'Get a Custom Website', slug: 'website-development' },
      { label: 'Redesign My Business Website', slug: 'website-redesign' },
      { label: 'Build an Online Store', slug: 'ecommerce-website-development' },
      { label: 'Get a Modern Landing Page', slug: 'landing-page-development' },
      { label: 'Website Development Cost in India', slug: 'website-development' },
      { label: 'Affordable Website Development Services', slug: 'landing-page-development' },
    ],
  },
];
