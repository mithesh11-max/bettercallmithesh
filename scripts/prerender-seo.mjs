import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  throw new Error('dist/index.html not found — run vite build first');
}

const template = fs.readFileSync(templatePath, 'utf8');
const seoSrc = fs.readFileSync(path.join(rootDir, 'src', 'data', 'seoPages.ts'), 'utf8');

// Extract route metadata directly from src/data/seoPages.ts so there is a single source of truth.
const SITE_URL = 'https://bettercallmithesh.vercel.app';
const pageRegex =
  /slug:\s*'([^']+)'[\s\S]*?route:\s*'([^']+)'[\s\S]*?title:\s*(['"])((?:\\.|(?!\3).)*)\3[\s\S]*?metaDescription:\s*(['"])((?:\\.|(?!\5).)*)\5[\s\S]*?breadcrumbLabel:\s*(['"])((?:\\.|(?!\7).)*)\7[\s\S]*?serviceType:\s*(['"])((?:\\.|(?!\9).)*)\9/g;

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const pages = [];
let match;
while ((match = pageRegex.exec(seoSrc)) !== null) {
  pages.push({
    slug: match[1],
    route: match[2],
    title: match[4].replace(/\\'/g, "'"),
    metaDescription: match[6].replace(/\\'/g, "'"),
    breadcrumbLabel: match[8].replace(/\\'/g, "'"),
    serviceType: match[10].replace(/\\'/g, "'"),
  });
}

if (pages.length !== 10) {
  console.warn(`[prerender-seo] Expected 10 SEO pages, found ${pages.length}`);
}

for (const page of pages) {
  const canonical = `${SITE_URL}${page.route}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Better Call Mithesh',
        alternateName: ['bettercallmithesh', 'Mithesh Priyan M'],
        url: `${SITE_URL}/`,
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel, item: canonical },
        ],
      },
      {
        '@type': 'Service',
        name: page.serviceType,
        description: page.metaDescription,
        url: canonical,
        areaServed: ['Bengaluru', 'Karnataka', 'India'],
        provider: {
          '@type': 'Person',
          name: 'Mithesh Priyan M',
          url: `${SITE_URL}/`,
          telephone: '+917892494411',
          email: 'm.mitheshpriyan11@gmail.com',
        },
      },
    ],
  };

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(page.title)}</title>`);
  html = html.replace(
    /<meta name="description"[\s\S]*?content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(page.metaDescription)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description"[\s\S]*?content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(page.metaDescription)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description"[\s\S]*?content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(page.metaDescription)}" />`
  );
  html = html.replace(
    /<script id="dynamic-route-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="dynamic-route-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );

  const outDir = path.join(distDir, page.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  fs.writeFileSync(path.join(distDir, `${page.slug}.html`), html, 'utf8');
}

console.log(`[prerender-seo] Generated static SEO HTML for ${pages.length} service routes.`);
