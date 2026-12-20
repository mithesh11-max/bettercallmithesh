import { CONTACT } from '../data/portfolioData';
import { SITE_URL, type SeoPageData } from '../data/seoPages';

export const HOME_META = {
  title: 'Mithesh Priyan M — Freelance Creative Web Developer in Bengaluru',
  description:
    'Independent creative web developer in Bengaluru, India. Custom websites, interactive UI/UX, e-commerce, and AI experiences starting at ₹8,000+.',
  canonical: `${SITE_URL}/`,
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setRouteJsonLd(data: unknown): void {
  const id = 'dynamic-route-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Better Call Mithesh — Mithesh Priyan M',
        url: `${SITE_URL}/`,
        description: HOME_META.description,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: CONTACT.name,
        jobTitle: 'Independent Creative Web Developer',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/assets/portrait.jpg`,
        email: CONTACT.email,
        telephone: '+917892494411',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
        knowsAbout: [
          'Website Development',
          'Website Design',
          'Frontend Engineering',
          'UI/UX Design',
          'Website Animation',
          'E-commerce Development',
          'Technical SEO',
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: 'Better Call Mithesh',
        url: `${SITE_URL}/`,
        provider: { '@id': `${SITE_URL}/#person` },
        areaServed: ['Bengaluru', 'Karnataka', 'India'],
        telephone: '+917892494411',
        email: CONTACT.email,
        priceRange: '₹8,000 - ₹39,000+',
      },
    ],
  };
}

export function buildSeoPageJsonLd(page: SeoPageData) {
  const url = `${SITE_URL}${page.route}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: page.serviceType,
        description: page.metaDescription,
        url,
        areaServed: ['Bengaluru', 'Karnataka', 'India'],
        provider: {
          '@type': 'Person',
          name: CONTACT.name,
          url: `${SITE_URL}/`,
          telephone: '+917892494411',
          email: CONTACT.email,
        },
      },
      ...(page.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}

export function applySeoHead(page?: SeoPageData): void {
  const title = page ? page.title : HOME_META.title;
  const description = page ? page.metaDescription : HOME_META.description;
  const canonical = page ? `${SITE_URL}${page.route}` : HOME_META.canonical;

  document.title = title;
  setMetaTag('name', 'description', description);
  setCanonical(canonical);

  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonical);
  setMetaTag('property', 'og:image', `${SITE_URL}/assets/portrait.jpg`);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  setRouteJsonLd(page ? buildSeoPageJsonLd(page) : buildHomeJsonLd());
}
