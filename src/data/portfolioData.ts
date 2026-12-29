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
  { id: 'contact', label: 'CONTACT', number: '06' },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  industry: string;
  description: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  displayDomain: string;
  statusLabel: string;
  tags: string[];
  /** Client brand colour used only for tiny accents inside that project's presentation. */
  accent: string;
  /** Aspect treatment matched to the real screenshot's native proportions. */
  aspect: string;
  archived?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bamboo-brook',
    index: '01',
    title: 'Bamboo Brook',
    industry: 'Sustainable Crafts & Construction',
    description:
      'Editorial brand and product experience for bamboo furniture, handicrafts, interiors, and sustainable structures in Trichy and Bangalore.',
    image: '/assets/work/09-bamboo-brook.jpg',
    imageAlt: 'Bamboo Brook live website homepage showing the Bamboo Brook logo and Crafted from eco-friendly steel over dark green backdrop',
    liveUrl: 'https://bamboobrook.vercel.app/',
    displayDomain: 'bamboobrook.vercel.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Smooth Scroll', 'Brand Storytelling', 'Product Showcase'],
    accent: '#7FD858',
    aspect: 'aspect-[16/9] sm:aspect-[21/10]',
  },
  {
    id: 'in-design-fabrics',
    index: '02',
    title: 'IN DESIGN Fabrics',
    industry: 'Luxury Textiles',
    description:
      'Editorial product showcase for couture silks, bridal textiles, and bespoke fabric collections.',
    image: '/assets/work/05-in-design-fabrics.jpg',
    imageAlt: 'IN DESIGN Fabrics website screenshot showing the Woven for Grandeur homepage over silk and embroidery',
    liveUrl: 'https://www.indesignfabrics.com/',
    displayDomain: 'www.indesignfabrics.com',
    statusLabel: 'ARCHIVED BUILD',
    tags: ['Luxury Catalogue', 'Editorial Positioning', 'Direct Inquiry'],
    accent: '#C9A15C',
    aspect: 'aspect-[16/10] sm:aspect-[21/8]',
    archived: true,
  },
  {
    id: 'liyas-vet-clinic',
    index: '03',
    title: "Liya's Animal & Bird Clinic",
    industry: 'Veterinary & Exotic Pet Care',
    description:
      'Multi-page veterinary clinic site in Kothanur, Bengaluru for dogs, cats, birds, and exotic pets.',
    image: '/assets/work/08-liyas-vet-clinic.jpg',
    imageAlt: "Liya's Animal & Bird Clinic live website homepage showing little lives big love with golden retriever",
    liveUrl: 'https://liyasvetclinic.vercel.app/',
    displayDomain: 'liyasvetclinic.vercel.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Clinic Platform', 'Multi-Page UX', 'Local SEO'],
    accent: '#5E9BFF',
    aspect: 'aspect-[16/10] sm:aspect-[21/10]',
  },
  {
    id: 'imitation-tattoo-studio',
    index: '04',
    title: 'Imitation Tattoo Studio',
    industry: 'Tattoo Art & Studio',
    description:
      'Expressive dark-themed studio showcase with artist portfolios and direct tattoo booking.',
    image: '/assets/work/03-imitation.jpg',
    imageAlt: 'Imitation Tattoo Studio live website homepage with oversized typography on a dark background',
    liveUrl: 'https://imitation1.netlify.app/',
    displayDomain: 'imitation1.netlify.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Art Direction', 'Dark Interface', 'Booking Flow'],
    accent: '#F3EFE7',
    aspect: 'aspect-[16/11]',
  },
  {
    id: 'chandnis-academy',
    index: '05',
    title: "Chandni's Academy",
    industry: 'Education & Corporate Training',
    description:
      'Spoken English, confidence, and corporate leadership coaching platform in HSR Layout, Bengaluru.',
    image: '/assets/work/07-chandnis-academy.jpg',
    imageAlt: "Chandni's Academy live website homepage showing Learn Today. Lead Tomorrow. and Speak with confidence.",
    liveUrl: 'https://chandinisacademy.vercel.app/',
    displayDomain: 'chandinisacademy.vercel.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Brand Platform', 'Programme Architecture', 'Local SEO'],
    accent: '#D852CE',
    aspect: 'aspect-[16/10] sm:aspect-[21/10]',
  },
  {
    id: 'ismile-dental-care',
    index: '06',
    title: 'iSmile Dental Care',
    industry: 'Healthcare',
    description:
      'Patient-first dental clinic site highlighting implants, treatments, and instant appointment booking.',
    image: '/assets/work/04-my-smile-care.jpg',
    imageAlt: 'iSmile Dental Care live website homepage with the headline Your smile. Your confidence. Our care.',
    liveUrl: 'https://mysmilecare1.netlify.app/',
    displayDomain: 'mysmilecare1.netlify.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Healthcare UX', 'Treatment Showcase', 'Appointments'],
    accent: '#8FD9C9',
    aspect: 'aspect-[16/10] sm:aspect-[21/10]',
  },
  {
    id: 'rs-precision-shafts',
    index: '07',
    title: 'RS Precision Shafts',
    industry: 'Industrial Manufacturing',
    description:
      'Corporate website architecture and technical product catalogue engineered for precision manufacturing.',
    image: '/assets/work/01-rs-precision-shafts.jpg',
    imageAlt: 'RS Precision Shafts live website homepage showing precision engineered shafts for critical industries',
    liveUrl: 'https://www.rsprecisionshafts.in/',
    displayDomain: 'www.rsprecisionshafts.in',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Web Architecture', 'Product Catalogue', 'Performance'],
    accent: '#4C9AFF',
    aspect: 'aspect-[16/10] sm:aspect-[21/10]',
  },
  {
    id: 'home-studios',
    index: '08',
    title: 'Home Studios',
    industry: 'Architecture & Construction',
    description:
      '1:1 scale 3D home walkthrough platform built for a Bengaluru architecture and construction studio.',
    image: '/assets/work/06-home-studios.jpg',
    imageAlt: 'Home Studios website homepage with large HOME STUDIOS typography over a dark architectural visual',
    liveUrl: 'https://homestudios.vercel.app/',
    displayDomain: 'homestudios.vercel.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['1:1 3D Walkthroughs', 'Architecture', 'Custom Frontend'],
    accent: '#BDD46E',
    aspect: 'aspect-[16/10] sm:aspect-[21/10]',
  },
  {
    id: 'nayak-associates',
    index: '09',
    title: 'Nayak Associates',
    industry: 'Real Estate & Construction',
    description:
      'Real estate consulting, construction, and interior design platform for an HSR Layout, Bengaluru advisory active since 2012.',
    image: '/assets/work/02-nayak-associates.jpg',
    imageAlt: 'Nayak Associates website design showing the headline Your next address, properly mapped',
    liveUrl: 'https://nayakassociates1.netlify.app/',
    displayDomain: 'nayakassociates1.netlify.app',
    statusLabel: 'LIVE WEBSITE',
    tags: ['Consulting Platform', 'Editorial Layout', 'Lead Capture'],
    accent: '#FF5B5B',
    aspect: 'aspect-[16/11]',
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
    title: 'Creative Web Design',
    description:
      'Custom visual direction, typography, and responsive layouts built around your brand.',
    deliverables: ['Art Direction', 'Typography Systems', 'Editorial Layouts'],
  },
  {
    number: '02',
    title: 'Frontend Development',
    description:
      'Fast, scalable React, TypeScript, and modern web builds that work cleanly on every screen.',
    deliverables: ['React & TypeScript', 'Semantic HTML / CSS', 'Core Web Vitals'],
  },
  {
    number: '03',
    title: 'Interaction Design',
    description:
      'Scroll choreography, micro-interactions, and motion systems that make the interface feel alive.',
    deliverables: ['GSAP & Framer Motion', 'Scroll Choreography', 'Custom Cursors'],
  },
  {
    number: '04',
    title: 'E-commerce & Business Websites',
    description:
      'Product catalogues, service websites, and direct WhatsApp conversion flows built for real leads.',
    deliverables: ['Product Showcases', 'WhatsApp & Lead Flows', 'Brand Credibility'],
  },
  {
    number: '05',
    title: 'AI Integration',
    description:
      'Custom AI assistants and intelligent site features backed by your verified business data.',
    deliverables: ['Custom AI Assistants', 'Serverless LLM Proxies', 'Knowledge Engines'],
  },
  {
    number: '06',
    title: 'Deployment & Optimization',
    description:
      'Domain setup, technical SEO schema, speed optimisation, and clean production handover.',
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
    description: 'Scope your goals, audience, and key conversion pages in one direct call.',
    focus: 'Briefing & Strategy',
  },
  {
    number: '02',
    title: 'DESIGN',
    description: 'Craft the visual language, layout hierarchy, and interactive motion direction.',
    focus: 'Art Direction & UI',
  },
  {
    number: '03',
    title: 'DEVELOP',
    description: 'Build responsive React/TypeScript code with smooth desktop & mobile animations.',
    focus: 'Engineering & Motion',
  },
  {
    number: '04',
    title: 'LAUNCH',
    description: 'Test Core Web Vitals, wire SEO schema, connect domain, and ship live.',
    focus: 'QA, SEO & Go-Live',
  },
];

export interface PricingPackage {
  id: string;
  code: string;
  tier: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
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
    originalPrice: '₹15,000',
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
    price: '₹11,000+',
    originalPrice: '₹18,000',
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
      'AI chatbot integration.',
      'Custom design system.',
      'Priority support.',
    ],
  },
];
