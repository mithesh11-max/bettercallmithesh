export const CONTACT = {
  name: 'Mithesh Priyan M',
  role: 'Creative Web Developer',
  location: 'Bengaluru, India',
  phoneDisplay: '+91 78924 94411',
  phoneHref: 'tel:+917892494411',
  email: 'm.mitheshpriyan11@gmail.com',
  emailHref:
    'mailto:m.mitheshpriyan11@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Mithesh%20Priyan%20M',
  whatsappBase: 'https://wa.me/917892494411',
  whatsappGeneral:
    "https://wa.me/917892494411?text=Hi%20Mithesh%2C%20I%20saw%20your%20portfolio%20and%20I'd%20like%20to%20discuss%20a%20digital%20project.",
};

export function getWhatsAppPackageUrl(packageName: string, price: string): string {
  const message = `Hi Mithesh, I'm interested in the ${packageName} package (${price}) from your portfolio. Let's discuss my project.`;
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  id: string;
  label: string;
  number: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'ABOUT', number: '01' },
  { id: 'work', label: 'WORK', number: '02' },
  { id: 'capabilities', label: 'CAPABILITIES', number: '03' },
  { id: 'process', label: 'PROCESS', number: '04' },
  { id: 'pricing', label: 'PRICING', number: '05' },
  { id: 'amexo', label: 'AMEXO', number: '06' },
  { id: 'contact', label: 'CONTACT', number: '07' },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  industry: string;
  category: 'industrial-architecture' | 'brand-studio' | 'healthcare-luxury';
  description: string;
  image: string;
  liveUrl?: string;
  displayDomain: string;
  statusLabel: string;
  tags: string[];
  layout: 'featured-full' | 'wide-left' | 'compact-right' | 'compact-left' | 'wide-right' | 'case-study';
  themeSurface: 'steel' | 'ink' | 'clinical' | 'ivory' | 'architectural' | 'editorial';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rs-precision-shafts',
    index: '01',
    title: 'RS PRECISION SHAFTS',
    industry: 'Industrial Manufacturing',
    category: 'industrial-architecture',
    description:
      'Corporate website architecture and product catalogue for a precision engineering manufacturer.',
    image: '/assets/work/01-rs-precision-shafts.jpg',
    liveUrl: 'https://www.rsprecisionshafts.in/',
    displayDomain: 'www.rsprecisionshafts.in',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Web Architecture', 'Product Catalogue', 'Performance'],
    layout: 'featured-full',
    themeSurface: 'steel',
  },
  {
    id: 'imitation-tattoo-studio',
    index: '02',
    title: 'IMITATION TATTOO STUDIO',
    industry: 'Studio & Art',
    category: 'brand-studio',
    description:
      'An expressive dark-themed digital experience showcasing custom tattoo artistry and studio services.',
    image: '/assets/work/03-imitation.jpg',
    liveUrl: 'https://imitation1.netlify.app/',
    displayDomain: 'imitation1.netlify.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Art Direction', 'Dark Interface', 'Booking Flow'],
    layout: 'wide-left',
    themeSurface: 'ink',
  },
  {
    id: 'ismile-dental-care',
    index: '03',
    title: 'ISMILE DENTAL CARE',
    industry: 'Healthcare',
    category: 'healthcare-luxury',
    description:
      'A patient-focused website presenting specialized dental treatments, consultations and clinic information.',
    image: '/assets/work/04-my-smile-care.jpg',
    liveUrl: 'https://mysmilecare1.netlify.app/',
    displayDomain: 'mysmilecare1.netlify.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Healthcare UX', 'Treatment Showcase', 'Consultations'],
    layout: 'compact-right',
    themeSurface: 'clinical',
  },
  {
    id: 'in-design-fabrics',
    index: '04',
    title: 'IN DESIGN FABRICS',
    industry: 'Luxury Textiles',
    category: 'healthcare-luxury',
    description:
      'A premium digital catalogue for designer fabrics, couture materials and bespoke bridal textiles.',
    image: '/assets/work/05-in-design-fabrics.jpg',
    liveUrl: 'https://www.indesignfabrics.com/',
    displayDomain: 'www.indesignfabrics.com',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Luxury Catalogue', 'Editorial Positioning', 'Direct Inquiry'],
    layout: 'compact-left',
    themeSurface: 'ivory',
  },
  {
    id: 'home-studios',
    index: '05',
    title: 'HOME STUDIOS',
    industry: 'Architecture & Construction',
    category: 'industrial-architecture',
    description:
      'A digital platform showcasing real-size 1:1 scale 3D walkthrough experiences, architecture and construction services.',
    image: '/assets/work/06-home-studios.jpg',
    liveUrl: 'https://homestudios.vercel.app/',
    displayDomain: 'homestudios.vercel.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['1:1 3D Walkthroughs', 'Architecture', 'Custom Frontend'],
    layout: 'wide-right',
    themeSurface: 'architectural',
  },
  {
    id: 'nayak-associates',
    index: '06',
    title: 'NAYAK ASSOCIATES',
    industry: 'Legal & Real Estate',
    category: 'brand-studio',
    description:
      'A high-trust digital platform for Bengaluru-based real estate and property law consultancy.',
    image: '/assets/work/02-nayak-associates.jpg',
    liveUrl: undefined,
    displayDomain: 'CASE STUDY · LIVE URL PENDING',
    statusLabel: 'CASE STUDY',
    tags: ['Advisory UX', 'Editorial Layout', 'Lead Capture'],
    layout: 'case-study',
    themeSurface: 'editorial',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'CREATIVE WEB DESIGN',
    description:
      'Distinctive visual identities, art direction, layout systems and custom website experiences.',
    deliverables: ['Art Direction', 'Typography Systems', 'Editorial Layouts'],
  },
  {
    number: '02',
    title: 'FRONTEND DEVELOPMENT',
    description: 'Responsive, scalable and performance-focused web development.',
    deliverables: ['React & TypeScript', 'Semantic HTML / CSS', 'Core Web Vitals'],
  },
  {
    number: '03',
    title: 'INTERACTION DESIGN',
    description: 'Purposeful motion, micro-interactions and engaging user experiences.',
    deliverables: ['GSAP & Framer Motion', 'Scroll Choreography', 'Custom Cursors'],
  },
  {
    number: '04',
    title: 'E-COMMERCE & BUSINESS WEBSITES',
    description: 'Product catalogues, brand websites and business platforms designed to convert.',
    deliverables: ['Product Showcases', 'WhatsApp & Lead Flows', 'Brand Credibility'],
  },
  {
    number: '05',
    title: 'AI INTEGRATION',
    description: 'Conversational assistants, AI-powered experiences and intelligent website features.',
    deliverables: ['Custom AI Assistants', 'Serverless LLM Proxies', 'Knowledge Engines'],
  },
  {
    number: '06',
    title: 'DEPLOYMENT & OPTIMIZATION',
    description: 'Hosting, domain integration, SEO foundations, performance and launch support.',
    deliverables: ['Netlify / Vercel Edge', 'Technical SEO', 'Launch Handover'],
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understanding the business, goals, audience and requirements.',
    focus: 'Briefing & Strategy',
  },
  {
    number: '02',
    title: 'DESIGN',
    description: 'Developing the creative direction, visual language, layouts and interactions.',
    focus: 'Art Direction & UI',
  },
  {
    number: '03',
    title: 'DEVELOP',
    description: 'Building the website with responsive frontend architecture and refined interactions.',
    focus: 'Engineering & Motion',
  },
  {
    number: '04',
    title: 'LAUNCH',
    description: 'Testing, optimizing, deploying and handing over the completed website.',
    focus: 'QA, SEO & Go-Live',
  },
];

export interface PricingPackage {
  id: string;
  code: string;
  tier: string;
  subtitle: string;
  price: string;
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  includes: string[];
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    code: 'PACKAGE 01',
    tier: 'STARTER',
    subtitle: 'LANDING PLATFORM',
    price: '₹8,000+',
    ctaLabel: 'CHOOSE STARTER',
    includes: [
      'Single high-impact landing page.',
      'Custom interaction design.',
      'Fully responsive layout.',
      'Direct contact and lead conversion.',
      '5–7 day delivery.',
    ],
  },
  {
    id: 'business',
    code: 'PACKAGE 02',
    tier: 'BUSINESS',
    subtitle: 'COMPLETE BRAND WEBSITE',
    price: '₹18,000+',
    badge: 'MOST POPULAR',
    featured: true,
    ctaLabel: 'CHOOSE BUSINESS',
    includes: [
      'Multi-page company website.',
      'Custom creative direction.',
      'Services, portfolio and legal pages.',
      'Performance optimization.',
      'SEO architecture.',
      '10–14 day delivery.',
    ],
  },
  {
    id: 'enterprise',
    code: 'PACKAGE 03',
    tier: 'ENTERPRISE',
    subtitle: 'CUSTOM DIGITAL EXPERIENCE',
    price: '₹39,000+',
    ctaLabel: 'CHOOSE ENTERPRISE',
    includes: [
      'Advanced custom website.',
      'Sophisticated motion and interactions.',
      '3D/Canvas experiences where appropriate.',
      'AMEXO AI integration.',
      'Custom design system.',
      'Priority support.',
    ],
  },
];
