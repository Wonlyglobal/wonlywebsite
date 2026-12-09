// SPA fallback for GitHub Pages + BrowserRouter.
// GitHub Pages returns 404.html for any path it can't find on disk (e.g. a
// deep link like /products/security-doors refreshed directly). By making
// 404.html a copy of index.html, the app still boots and React Router renders
// the correct route from window.location — so refreshes never 404.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { optimizeHomeEntry } from './home-first-frame.mjs';
import { execFileSync } from 'node:child_process';
import { articleLinkPaths, resolveArticleHref } from '../src/lib/article-links.mjs';

const src = 'dist/index.html';
const dest = 'dist/404.html';

if (!existsSync(src)) {
  console.warn(`postbuild: ${src} not found — did the build run?`);
  process.exit(1);
}
const currentIndex = readFileSync(src, 'utf8');
// Vite and the npm lifecycle can both run this script. Keep derived routes
// based on the original shell even after the first pass enhances the homepage.
const shell = currentIndex.includes('id="home-app-assets"')
  ? readFileSync(dest, 'utf8')
  : currentIndex;
writeFileSync(dest, shell, 'utf8');
console.log(`postbuild: created ${dest} from the original app shell`);

// Codeup's production job runs `npm run build` and packages dist/ immediately.
// Keep scheduled articles and their crawler-facing HTML inside that standard
// build instead of depending on a separate Chromium prerender step.
const publicationDate = JSON.parse(readFileSync('dist/publication.json', 'utf8')).date;
if (!/^\d{4}-\d{2}-\d{2}$/.test(publicationDate)) throw new Error('Invalid publication cutoff');
execFileSync(process.execPath, ['scripts/sync-article-sitemap.mjs'], {
  stdio: 'inherit', env: { ...process.env, WONLY_PUBLICATION_DATE: publicationDate },
});
copyFileSync('public/sitemap.xml', 'dist/sitemap.xml');
const articleRoutes = new Set(articleLinkPaths(readFileSync('dist/sitemap.xml', 'utf8')));

const SITE = 'https://www.wonlyglobal.com';
const ARTICLE_DIR = 'content/articles';
const LOCALES = ['en', 'ar', 'fr', 'ru', 'es', 'pt'];
const RTL = new Set(['ar']);
const TODAY = publicationDate;

const escapeHtml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const renderInline = (value, locale) => {
  const text = String(value);
  const token = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let html = '';
  let cursor = 0;
  for (const match of text.matchAll(token)) {
    const index = match.index ?? 0;
    html += escapeHtml(text.slice(cursor, index));
    const part = match[0];
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const safeHref = /^(?:\/|https?:\/\/)/.test(href) ? resolveArticleHref(href, locale, articleRoutes) : '#';
      html += `<a href="${escapeHtml(safeHref)}">${escapeHtml(label)}</a>`;
    } else if (part.startsWith('**')) {
      html += `<strong>${escapeHtml(part.slice(2, -2))}</strong>`;
    } else {
      html += `<em>${escapeHtml(part.slice(1, -1))}</em>`;
    }
    cursor = index + part.length;
  }
  return html + escapeHtml(text.slice(cursor));
};

const unquote = (value = '') => {
  const trimmed = value.trim();
  return trimmed.startsWith('"') && trimmed.endsWith('"')
    ? trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\')
    : trimmed;
};

function parseArticle(file) {
  const raw = readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: invalid frontmatter`);
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const item = line.match(/^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/);
    if (item && item[2]) meta[item[1]] = unquote(item[2]);
  }
  return { meta, body: match[2].trim() };
}

function articleBody(article, locale) {
  const blocks = [];
  let list = [];
  const flush = () => {
    if (!list.length) return;
    blocks.push(`<ul>${list.map((item) => `<li>${renderInline(item, locale)}</li>`).join('')}</ul>`);
    list = [];
  };
  const galleryImage = /^!\[([^\]]+)\]\((\/images\/[a-zA-Z0-9_./-]+\.(?:webp|jpe?g|png|avif))\)$/;
  const gallery = [];
  const flushGallery = () => {
    if (!gallery.length) return;
    blocks.push(`<div class="my-9 grid gap-6 md:-mx-14 md:my-10 md:grid-cols-2">${gallery.join('')}</div>`);
    gallery.length = 0;
  };
  const productLink = /^> \[([^\]]+)\]\((\/products\/[a-z0-9/-]+(?:#[a-z0-9.-]+)?)\)(?: !\[\]\((\/images\/[a-zA-Z0-9_./-]+\.(?:webp|jpe?g|png|avif))\))?$/;
  const productLinks = [];
  const flushProductLinks = () => {
    if (!productLinks.length) return;
    const columns = productLinks.length === 1 ? 'sm:max-w-sm' : productLinks.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';
    blocks.push(`<ul class="my-6 grid gap-2 ${columns}">${productLinks.join('')}</ul>`);
    productLinks.length = 0;
  };
  for (const rawLine of article.body.split(/\r?\n/)) {
    const line = rawLine.trim();
    const product = line.match(productLink);
    if (product) {
      flush();
      flushGallery();
      const href = escapeHtml(resolveArticleHref(product[2], locale, articleRoutes));
      const label = escapeHtml(product[1]);
      const image = product[3]
        ? `<div class="relative aspect-[4/3] bg-white sm:aspect-square"><img src="${escapeHtml(product[3])}" alt="" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-contain p-1.5 sm:p-3" /></div>`
        : '';
      const layout = image ? 'grid grid-cols-[7rem_minmax(0,1fr)] sm:grid-cols-[5.25rem_minmax(0,1fr)]' : 'block';
      productLinks.push(`<li class="min-w-0"><a href="${href}" class="${layout} h-full overflow-hidden rounded-xl border border-[#ded3bf] bg-[#faf7f1] text-sm font-semibold text-[#755722] hover:underline">${image}<span class="flex items-center justify-between gap-2 px-3 py-3 sm:px-2"><span>${label}</span><span aria-hidden="true">↗</span></span></a></li>`);
      continue;
    }
    flushProductLinks();
    const image = line.match(galleryImage);
    if (image) {
      flush();
      const src = escapeHtml(image[2]);
      const caption = escapeHtml(image[1]);
      gallery.push(`<figure class="min-w-0"><img src="${src}" alt="${caption}" loading="lazy" decoding="async" class="aspect-video w-full rounded-[4px] object-cover" /><figcaption class="mt-2.5 border-s-2 border-[#b69350] ps-3 text-sm leading-relaxed">${caption}</figcaption></figure>`);
      continue;
    }
    flushGallery();
    if (!line) { flush(); continue; }
    if (line.startsWith('## ')) {
      flush();
      blocks.push(`<h2>${escapeHtml(line.slice(3))}</h2>`);
    } else if (/^[-*]\s+/.test(line)) {
      list.push(line.replace(/^[-*]\s+/, ''));
    } else {
      flush();
      blocks.push(`<p>${renderInline(line, locale)}</p>`);
    }
  }
  flush();
  flushGallery();
  flushProductLinks();
  const { youtubeId, youtubeTitle, title } = article.meta;
  if (youtubeId && /^[A-Za-z0-9_-]{11}$/.test(youtubeId)) {
    const playerTitle = escapeHtml(youtubeTitle || title);
    blocks.splice(1, 0, `<figure style="margin:28px 0"><iframe src="https://www.youtube.com/embed/${youtubeId}" title="${playerTitle}" style="display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#000" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><figcaption><a href="https://www.youtube.com/watch?v=${youtubeId}" aria-label="${playerTitle} · YouTube">YouTube ↗</a></figcaption></figure>`);
  }
  return blocks.join('\n');
}

function replaceTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function routeShellWithoutStaticFallback(html) {
  const fallbackStart = html.indexOf('<div id="static-fallback"');
  const fallbackEnd = fallbackStart < 0 ? -1 : html.indexOf('</script>', fallbackStart);
  return fallbackStart >= 0 && fallbackEnd >= 0
    ? `${html.slice(0, fallbackStart)}${html.slice(fallbackEnd + '</script>'.length)}`
    : html;
}

// The production pipeline packages the Vite build without running Chromium.
// Articles already get static HTML below; give every Portuguese core route an
// equivalent crawler-facing shell so it never falls back to the English home
// canonical before React boots.
function renderPortugueseCorePages() {
  const seoSource = readFileSync('src/lib/seo-locales.ts', 'utf8');
  const ptBlock = seoSource.match(/\n\s*pt:\s*\{([\s\S]*?)\n\s*\},\n\};/)?.[1];
  if (!ptBlock) throw new Error('postbuild: Portuguese SEO map not found');
  const entries = [...ptBlock.matchAll(/"([^"]+)":\s*\{\s*title:\s*"([^"]+)",\s*description:\s*"([^"]+)"\s*\}/g)];
  if (entries.length !== 20) throw new Error(`postbuild: expected 20 Portuguese core SEO entries, found ${entries.length}`);

  for (const [, baseRoute, title, description] of entries) {
    const normalizedBase = baseRoute === '/' ? '/' : `${baseRoute}/`;
    const route = baseRoute === '/' ? '/pt/' : `/pt${normalizedBase}`;
    const canonical = `${SITE}${route}`;
    const alternates = [
      ...LOCALES.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${locale === 'en' ? normalizedBase : `/${locale}${normalizedBase}`}" />`),
      `<link rel="alternate" hreflang="x-default" href="${SITE}${normalizedBase}" />`,
    ].join('\n');
    let html = shell
      .replace(/<html\b[^>]*>/i, '<html lang="pt" dir="ltr">')
      .replace(/<link\s+rel="alternate"[^>]*>\s*/gi, '')
      .replace('</head>', `${alternates}\n</head>`);
    html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = replaceTag(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
    html = replaceTag(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
    html = replaceTag(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
    html = replaceTag(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
    html = replaceTag(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
    const output = path.join('dist', route.replace(/^\//, ''), 'index.html');
    mkdirSync(path.dirname(output), { recursive: true });
    writeFileSync(output, html, 'utf8');
  }
  console.log(`postbuild: generated ${entries.length} Portuguese core route shells`);
}

function renderArticle(article, locale) {
  const { meta } = article;
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const route = `${prefix}/insights/${meta.slug}/`;
  const canonical = `${SITE}${route}`;
  const cover = `${SITE}/images/${String(meta.cover || '').replace(/^\/?(images\/)?/, '')}`;
  const alternates = [
    ...LOCALES.map((lang) => {
      const langPrefix = lang === 'en' ? '' : `/${lang}`;
      return `<link rel="alternate" hreflang="${lang}" href="${SITE}${langPrefix}/insights/${meta.slug}/" />`;
    }),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/insights/${meta.slug}/" />`,
  ].join('\n');
  const jsonLd = escapeHtml(JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: meta.title,
    description: meta.description,
    image: cover,
    datePublished: meta.date,
    dateModified: meta.modifiedDate || meta.date,
    inLanguage: locale,
    author: { '@type': 'Organization', name: 'WONLY' },
    publisher: { '@type': 'Organization', name: 'WONLY' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  })).replace(/&quot;/g, '"');
  const staticArticle = `<main id="seo-article" style="max-width:900px;margin:0 auto;padding:48px 24px;font-family:Arial,sans-serif;color:#221f20"><article><p>${escapeHtml(meta.category)}</p><h1>${escapeHtml(meta.title)}</h1><p>${escapeHtml(meta.dateLabel)}</p><img src="${escapeHtml(cover)}" alt="${escapeHtml(meta.title)}" style="max-width:100%;height:auto" /><p>${escapeHtml(meta.excerpt)}</p>${articleBody(article, locale)}</article></main>`;

  let html = routeShellWithoutStaticFallback(shell)
    .replace(/<html\b[^>]*>/i, `<html lang="${locale}" dir="${RTL.has(locale) ? 'rtl' : 'ltr'}">`)
    .replace(/<link\s+rel="alternate"[^>]*>\s*/gi, '')
    .replace('</head>', `${alternates}\n<script type="application/ld+json">${jsonLd}</script>\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${staticArticle}</div>`);
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.seoTitle)}</title>`);
  html = replaceTag(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(meta.description)}" />`);
  html = replaceTag(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
  html = replaceTag(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(meta.seoTitle)}" />`);
  html = replaceTag(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(meta.description)}" />`);
  html = replaceTag(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
  html = replaceTag(html, /<meta\s+property="og:image"[^>]*>/i, `<meta property="og:image" content="${cover}" />`);
  return { route, html };
}

const PRIORITY_LANDING_PAGES = [
  {
    route: '/security-door-manufacturer/',
    title: 'Security Door Manufacturer & OEM Supplier | WONLY',
    description: 'Source steel, cast-aluminium and fire-rated security doors from WONLY for distribution, residential and commercial projects with OEM/ODM support.',
    eyebrow: 'Manufacturer & OEM',
    h1: 'Security Door Manufacturer for Global Projects',
    lead: 'Work directly with a security door manufacturer covering engineered doorsets, custom finishes, smart-lock integration, project documentation and export delivery.',
    sections: [
      ['A Manufacturing Partner From Specification to Delivery', 'WONLY manufactures security doors for residential, hospitality, commercial and institutional projects. The range covers steel and cast-aluminium entrance doors, fire-rated configurations, smart doors and coordinated lock options.'],
      ['What Buyers Should Define Before Quotation', 'Provide the destination market, opening schedule, quantity, security target, fire and acoustic requirements, finish, smart-lock integration and export delivery plan.'],
      ['From Requirement to Delivery', 'Review the proposed doorset, drawings and compliance scope; approve samples and a reference specification; then inspect, package and deliver with installation and handover documentation.'],
    ],
    faq: [
      ['Does WONLY support OEM and private-label security doors?', 'Yes. Branding, finish, configuration and packaging can be reviewed against production, certification and minimum-order requirements.'],
      ['Which security door types can be supplied?', 'The portfolio includes steel and cast-aluminium security doors, smart doors, fire-rated project doors and application-specific entrance solutions.'],
    ],
  },
  {
    route: '/smart-door-manufacturer/',
    title: 'Smart Door Manufacturer for Projects & Distribution | WONLY',
    description: 'Source integrated smart doors with biometric entry, sensing, automatic opening and project engineering from WONLY, a global smart door manufacturer.',
    eyebrow: 'Integrated Smart Entry',
    h1: 'Smart Door Manufacturer for Connected Entrances',
    lead: 'Specify the door, lock, sensors, power, emergency access and whole-home connectivity as one coordinated entrance system.',
    sections: [
      ['Smart Entry Works Best as One Engineered System', 'A smart door is more than a conventional leaf fitted with an electronic lock. Structure, sensing distance, motorised opening, anti-pinch protection, power backup, network behaviour and mechanical emergency access must work together.'],
      ['What Buyers Should Define Before Quotation', 'Define the user journey, door construction, access methods, power and connectivity, safety behaviour and the local service model before selecting a platform.'],
      ['From Requirement to Delivery', 'Select a platform and confirm the door, lock, sensor, power and integration boundary; approve a working sample; then plan production, commissioning materials, spares and after-sales handover.'],
    ],
    faq: [
      ['Can WONLY supply a complete smart door rather than only a lock?', 'Yes. WONLY coordinates the physical doorset and smart-entry functions as one product platform.'],
      ['How is access retained during a power or network failure?', 'The specified configuration should include documented battery, backup-power and mechanical emergency-access paths.'],
    ],
  },
  {
    route: '/smart-lock-oem-odm/',
    title: 'Smart Lock OEM & ODM Manufacturer | WONLY',
    description: 'Build a private-label fingerprint, face or palm-vein smart lock range with WONLY OEM/ODM engineering, sampling, production and export support.',
    eyebrow: 'Private Label Programme',
    h1: 'Smart Lock OEM & ODM Manufacturing',
    lead: 'Develop a market-ready smart-lock line with verified hardware, biometric options, branding, packaging and scalable production support.',
    sections: [
      ['Define the Market Before Selecting the Lock', 'A reliable OEM/ODM programme starts with the door type, target price band, user flow, climate, credentials, connectivity and local service model—not a cosmetic logo change at the end.'],
      ['What Buyers Should Define Before Quotation', 'Confirm the target segment, door compatibility, credential mix, brand package, compliance and privacy requirements, quality controls and after-sales responsibility.'],
      ['From Requirement to Delivery', 'Select the base platform, confirm engineering and compliance scope, validate samples for fit and reliability, then release production with inspection criteria and support documents.'],
    ],
    faq: [
      ['What can be customised in an OEM smart lock?', 'Depending on the platform, options may include logo, colour, access methods, mortise preparation, packaging, manuals and selected software settings.'],
      ['Can WONLY match a smart lock to an existing door range?', 'Yes. Door thickness, preparation, mortise, handing, wiring and installation details must be reviewed before selection.'],
    ],
  },
  {
    route: '/solutions/acoustic-stc-entrance-doors/',
    title: 'Acoustic & STC-Rated Entrance Doors for Projects | WONLY',
    description: 'Specify acoustic entrance doors for apartments, hotels and premium projects with STC targets, seals, thresholds, hardware and installation coordinated by WONLY.',
    eyebrow: 'Acoustic Door Systems',
    h1: 'Acoustic and STC-Rated Entrance Doors',
    lead: 'Coordinate the complete opening around a measurable sound-control target instead of treating the door leaf as an isolated acoustic product.',
    sections: [
      ['Acoustic Performance Belongs to the Complete Opening', 'STC or Rw performance depends on the tested door, frame, perimeter seals, threshold, glazing, hardware preparation and installation.'],
      ['What Buyers Should Define Before Quotation', 'State the rating system and target, wall and frame construction, seal strategy, hardware preparation, conflicting fire or egress requirements and site acceptance method.'],
      ['Evidence Before Award', 'Compare the proposed opening with the test specimen, approve seal-detail drawings and define installation and field-verification checkpoints.'],
    ],
    faq: [
      ['Is STC the same as Rw?', 'No. They are different rating systems and should not be treated as numerically interchangeable without an acoustic consultant review.'],
      ['Does a laboratory rating guarantee site performance?', 'No. Field performance also depends on wall interfaces, installation quality, gaps, seals and adjacent construction.'],
    ],
  },
  {
    route: '/products/security-doors/fire-rated/',
    title: 'Fire-Rated Security Door Manufacturer for Projects | WONLY',
    description: 'Specify fire-rated security doors for residential and commercial projects with documentation review, hardware coordination and bulk delivery support from WONLY.',
    eyebrow: 'Project Doors',
    h1: 'Fire-Rated Security Doors for Project Specifications',
    lead: 'Coordinate fire resistance, forced-entry protection, hardware and installation as one documented doorset for residential, hospitality and commercial projects.',
    sections: [
      ['Fire Rating Belongs to the Tested Assembly', 'The leaf, frame, seals, hinges, lock, closer, glazing and installation method must match the documented assembly.'],
      ['What Buyers Should Define Before Quotation', 'State the jurisdiction, test standard, rated duration, opening schedule, wall type, hardware, access-control needs and required submittal package.'],
      ['Evidence Before Award', 'Verify the report scope against the exact proposed configuration and approve shop drawings, hardware matrix, labels, installation instructions and maintenance requirements.'],
    ],
    faq: [
      ['Is every security door automatically fire-rated?', 'No. Fire resistance requires separate evidence for the complete doorset and intended configuration.'],
      ['Can access control be added?', 'Often yes, but the selected hardware and preparation must remain within the approved assembly or be reviewed by the responsible authority.'],
    ],
  },
  {
    route: '/solutions/coastal-corrosion-resistant-security-doors/',
    title: 'Coastal Corrosion-Resistant Security Doors | WONLY',
    description: 'Specify corrosion-resistant security doors for coastal villas and projects with material, finish, hardware, salt-exposure and maintenance requirements reviewed by WONLY.',
    eyebrow: 'Coastal Project Doors',
    h1: 'Coastal and Corrosion-Resistant Security Doors',
    lead: 'Select the complete doorset for salt, humidity, UV and cleaning exposure—not only a decorative finish described as weather resistant.',
    sections: [
      ['Durability Starts With the Exposure Category', 'Direct salt spray, prevailing weather, sheltered wet zones, humidity, UV, cleaning chemicals and maintenance frequency influence the required material and finish system.'],
      ['What Buyers Should Define Before Quotation', 'Document exposure, compatible base materials, finish layers, hardware durability, drainage details and the maintenance plan.'],
      ['Evidence Before Award', 'Review material declarations, finish specifications, hardware compatibility, applicable corrosion evidence, approved samples and maintenance instructions.'],
    ],
    faq: [
      ['Is aluminium automatically suitable for every coastal project?', 'No. Alloy, surface preparation, coating, hardware compatibility and maintenance must match the actual exposure.'],
      ['Can coastal doors include smart locks?', 'Yes, but electronic modules, cable entries, seals, mechanical components and backup access require coordinated moisture protection.'],
    ],
  },
  {
    route: '/solutions/commercial-steel-security-doors/',
    title: 'Commercial Steel Security Doors for Projects | WONLY',
    description: 'Specify commercial steel security doors for offices, hotels, apartments and public buildings with coordinated ratings, hardware, access control and project delivery.',
    eyebrow: 'Commercial Door Systems',
    h1: 'Commercial Steel Security Doors for Building Projects',
    lead: 'Turn the building risk strategy into coordinated steel doorsets, hardware, access control, fire and egress requirements for every opening.',
    sections: [
      ['Specify the Opening, Not a Generic Steel Door', 'Commercial entrances, service routes, plant rooms, offices and secure back-of-house openings face different traffic, attack, fire and egress conditions.'],
      ['What Buyers Should Define Before Quotation', 'Issue the opening schedule, risk zones, performance criteria, hardware sets, access-control matrix, finishes, quantities and delivery batches.'],
      ['Evidence Before Award', 'Verify the complete doorset, configuration-specific reports, hardware and controls matrix, approved sample, inspection plan and handover record.'],
    ],
    faq: [
      ['Are commercial steel security doors automatically fire-rated?', 'No. Forced-entry, fire, smoke and egress are separate requirements. Where several apply, evidence must cover the proposed complete assembly.'],
      ['Can access control and panic hardware be combined?', 'Often yes, but the operating logic, free egress, fire-alarm response, power-loss state and approved hardware configuration must be coordinated.'],
    ],
  },
];

function renderStaticRoute({ route, title, description, body, jsonLd, alternates = '', lang = 'en' }) {
  const canonical = `${SITE}${route}`;
  const fallbackStart = shell.indexOf('<div id="static-fallback"');
  const fallbackEnd = fallbackStart < 0 ? -1 : shell.indexOf('</script>', fallbackStart);
  const routeShell = fallbackStart >= 0 && fallbackEnd >= 0
    ? `${shell.slice(0, fallbackStart)}${shell.slice(fallbackEnd + '</script>'.length)}`
    : shell;
  let html = routeShell
    .replace(/<html\b[^>]*>/i, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
    // The base Vite shell includes homepage fallback content. Static route
    // documents replace it entirely so crawlers only see the target page.
    .replace(/<link\s+rel="alternate"[^>]*>\s*/gi, '')
    .replace('</head>', `${alternates}${jsonLd ? `\n<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = replaceTag(html, /<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  html = replaceTag(html, /<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`);
  html = replaceTag(html, /<meta\s+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = replaceTag(html, /<meta\s+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = replaceTag(html, /<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`);
  const output = path.join('dist', route.replace(/^\//, ''), 'index.html');
  mkdirSync(path.dirname(output), { recursive: true });
  writeFileSync(output, html, 'utf8');
}

// Commercial paths must never fall through to the homepage shell in the
// production Nginx try_files chain. Keep a useful crawler-visible document
// for these routes in the ordinary Docker build (which does not run Chromium).
function renderCommercialCoreRoutes() {
  const routes = [
    {
      route: '/products/security-doors/',
      title: 'Security Door Manufacturer — Cast-Aluminium & Fire-Rated | WONLY',
      description: 'WONLY manufactures cast-aluminium, steel and fire-rated security doors for distributors and projects, with OEM/ODM engineering and bulk supply support.',
      h1: 'Security Doors for Projects and Distribution',
      intro: 'WONLY offers security door solutions for residential, hospitality, commercial and institutional projects. Define the opening, destination market, performance requirements, finish and hardware before selecting a configuration.',
      sections: [
        ['Door options for different openings', 'Review steel and cast-aluminium entrance doors, smart door systems, fire-rated project doors and application-specific configurations against the needs of each opening.'],
        ['What to include in a project enquiry', 'Share the destination market, opening schedule, sizes, quantities, wall conditions, required performance evidence, finishes, hardware and delivery sequence. Requirements and certifications must be confirmed for the exact model and complete doorset configuration.'],
      ],
      links: [['Fire-rated security doors', '/products/security-doors/fire-rated/'], ['Security door series', '/products/security-doors/x70/'], ['Contact WONLY', '/contact/']],
    },
    {
      route: '/products/metal-doors/3-0/',
      locales: ['en'],
      title: 'Metal Door 3.0 Manufacturer for Projects | WONLY',
      description: 'Explore WONLY Metal Door 3.0 security-door models, with anti-pinch lock-body design, catalogue-described picking resistance and project options. Request model details.',
      h1: 'WONLY Metal Door 3.0 for Projects and Distribution',
      intro: 'Explore the WONLY Metal Door 3.0 range for residential distribution and projects. Compare this mechanical entrance platform with the earlier 2.0 generation and confirm the exact model, handing, finish and hardware against each opening schedule.',
      sections: [
        ['What defines the 3.0 generation', 'WONLY describes Metal Door 3.0 as a mechanical security-door platform with anti-pinch lock-body architecture and improved picking resistance. Confirm test evidence, applicable class and complete doorset configuration for the specific model before specifying it.'],
        ['Build a model-by-opening schedule', 'Record each opening mark, size, wall condition, handing, finish, lock preparation, hardware, quantity and delivery phase. Confirm whether each door is a standard model or requires a project configuration.'],
        ['Request project-ready product information', 'Share the destination market, target models, quantities and performance criteria. Request current drawings, test records, finish options, hardware details, and installation and maintenance documents for the selected configuration.'],
      ],
      links: [['Metal Door 2.0', '/products/metal-doors/2-0'], ['Metal Door 1.0 Pro', '/products/metal-doors/1-0-pro'], ['Contact WONLY', '/contact/']],
    },
    {
      route: '/products/smart-locks/',
      title: 'Smart Lock Manufacturer — Fingerprint & Biometric Locks | WONLY',
      description: 'Source biometric smart locks from WONLY with fingerprint, palm-vein, face recognition and app options for distributors, OEM brands and projects.',
      h1: 'Smart Locks for Doors, Distribution and Projects',
      intro: 'WONLY smart lock options include biometric access, video features and connected control. Select a lock around door preparation, user access methods, connectivity, power and the service model in the destination market.',
      sections: [
        ['Choose by door and user requirements', 'Confirm door thickness and preparation, handing, mortise, access credentials, visitor visibility, network needs, emergency access and installation conditions before choosing a platform.'],
        ['Plan an OEM or project enquiry', 'For a quotation, share the target market, door type, quantities, desired functions, branding or packaging needs, compliance scope and sample requirements. Final functions depend on the selected model and configuration.'],
      ],
      links: [['S80 smart lock', '/products/smart-locks/s80/'], ['Smart lock OEM and ODM', '/smart-lock-oem-odm/'], ['Contact WONLY', '/contact/']],
    },
    {
      route: '/contact/',
      title: 'Contact WONLY | Door, Smart Lock & OEM Enquiries',
      description: 'Contact WONLY for distributor, project or OEM/ODM enquiries. Email inquiry@wonlyglobal.com or message us on WhatsApp — replies within 24 hours.',
      h1: "Let's Open Your Market Together",
      intro: 'Contact WONLY for distributor, project and product enquiries. To help the team route your request, include your destination market, application, product interest and expected quantities.',
      sections: [
        ['Overseas sales enquiries', 'Email inquiry@wonlyglobal.com with your project or distribution requirements. The website enquiry form is available after the page application loads.'],
        ['Useful details to include', 'Add the project location, building type, opening or product schedule, performance requirements, preferred configuration, quantity and expected delivery timing.'],
      ],
      links: [['Security door range', '/products/security-doors/'], ['Smart lock range', '/products/smart-locks/'], ['Browse insights', '/insights/']],
    },
  ];

  const localized = {
    ar: {
      '/products/security-doors/': ['مصنّع أبواب أمان ومورّد OEM | WONLY', 'أبواب أمان فولاذية وألمنيوم مصبوب للمشاريع والموزعين، مع مقاومة للحريق والاقتحام وتخصيص المقاسات والتشطيبات والأقفال.'],
      '/products/smart-locks/': ['مصنّع أقفال ذكية ومورّد OEM | WONLY', 'أقفال WONLY الذكية بدخول بيومتري وبصمة ووجه وأوردة كف وتحكم بالتطبيق، للموزعين والمشاريع وخدمات OEM وODM.'],
      '/contact/': ['تواصل معنا واطلب عرض سعر | WONLY', 'تواصل مع WONLY لطلبات التوزيع والمشاريع وOEM/ODM. يرد فريق المبيعات الخارجية خلال 24 ساعة.'],
    },
    fr: {
      '/products/security-doors/': ['Fabricant de portes de sécurité et OEM | WONLY', 'Portes de sécurité en acier et aluminium moulé, résistantes au feu et à l’effraction, personnalisables pour projets et distributeurs.'],
      '/products/smart-locks/': ['Fabricant de serrures intelligentes OEM | WONLY', 'Serrures intelligentes WONLY avec empreinte, visage, veines de paume et application, destinées aux distributeurs et projets OEM/ODM.'],
      '/contact/': ['Contact et demande de devis | WONLY', 'Contactez WONLY pour la distribution, les projets et les demandes OEM/ODM. Notre équipe export répond sous 24 heures.'],
    },
    ru: {
      '/products/security-doors/': ['Производитель защитных дверей и OEM | WONLY', 'Защитные двери из стали и литого алюминия с огнестойкостью и взломостойкостью, индивидуальными размерами, отделкой и замками.'],
      '/products/smart-locks/': ['Производитель умных замков и OEM | WONLY', 'Умные замки WONLY с отпечатком, лицом, венами ладони и приложением для дистрибьюторов, проектов и программ OEM/ODM.'],
      '/contact/': ['Контакты и запрос предложения | WONLY', 'Свяжитесь с WONLY по вопросам дистрибуции, проектов и OEM/ODM. Экспортная команда отвечает в течение 24 часов.'],
    },
    es: {
      '/products/security-doors/': ['Fabricante de puertas de seguridad y OEM | WONLY', 'Puertas de acero y aluminio fundido resistentes al fuego y al robo, con medidas, acabados y cerraduras personalizables para proyectos.'],
      '/products/smart-locks/': ['Fabricante de cerraduras inteligentes OEM | WONLY', 'Cerraduras WONLY con huella, rostro, venas de palma y aplicación para distribuidores, proyectos y soluciones OEM/ODM.'],
      '/contact/': ['Contacto y solicitud de cotización | WONLY', 'Contacte con WONLY para distribución, proyectos y OEM/ODM. Nuestro equipo internacional responde en 24 horas.'],
    },
    pt: {
      '/products/security-doors/': ['Fabricante de portas de segurança e OEM | WONLY', 'Portas de aço e alumínio fundido resistentes ao fogo e à intrusão, com medidas, acabamentos e fechaduras personalizáveis para projetos.'],
      '/products/smart-locks/': ['Fabricante de fechaduras inteligentes OEM | WONLY', 'Fechaduras WONLY com impressão digital, rosto, veias da palma e aplicativo para distribuidores, projetos e soluções OEM/ODM.'],
      '/contact/': ['Contato e solicitação de orçamento | WONLY', 'Fale com a WONLY sobre distribuição, projetos e OEM/ODM. Nossa equipe internacional responde em até 24 horas.'],
    },
  };
  const localPath = (locale, route) => locale === 'en' ? route : `/${locale}${route}`;
  const pageLocales = (page) => page.locales || ['en', 'ar', 'fr', 'ru', 'es', 'pt'];
  for (const page of routes) {
    const locales = pageLocales(page);
    const alternates = [...locales.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${localPath(locale, page.route)}" />`), `<link rel="alternate" hreflang="x-default" href="${SITE}${page.route}" />`].join('\n');
    for (const locale of locales) {
      const route = localPath(locale, page.route);
      const [title, description] = locale === 'en' ? [page.title, page.description] : localized[locale][page.route];
      const heading = locale === 'en' ? page.h1 : title;
      const body = `<main id="seo-commercial-page" style="max-width:980px;margin:0 auto;padding:48px 24px;font-family:Arial,sans-serif;color:#221f20"><article><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(locale === 'en' ? page.intro : description)}</p>${locale === 'en' ? page.sections.map(([sectionHeading, text]) => `<section><h2>${escapeHtml(sectionHeading)}</h2><p>${escapeHtml(text)}</p></section>`).join('') : `<section><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p></section>`}<nav aria-label="Related pages"><ul>${page.links.map(([label, href]) => `<li><a href="${href}">${escapeHtml(label)}</a></li>`).join('')}</ul></nav></article></main>`;
      renderStaticRoute({ route, title, description, lang: locale, alternates, body, jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: heading, description, url: `${SITE}${route}`, inLanguage: locale } });
    }
  }

  // Assert the crawler-facing artifacts before Docker packages dist/. This
  // catches a regression in output paths, canonical URLs, or route-specific
  // content instead of silently shipping the homepage fallback.
  for (const page of routes) {
    for (const locale of pageLocales(page)) {
      const route = localPath(locale, page.route);
      const file = path.join('dist', route.replace(/^\//, ''), 'index.html');
      const html = readFileSync(file, 'utf8');
      const canonical = `<link rel="canonical" href="${SITE}${route}" />`;
      if (!html.includes(canonical) || !html.includes('<h1>') || !html.includes('id="seo-commercial-page"')) {
        throw new Error(`postbuild: route-specific SEO HTML is incomplete for ${route}`);
      }
    }
  }
  console.log(`postbuild: generated and verified ${routes.length * 6} multilingual commercial core route shells`);
}

function renderEnglishPriorityRoutes() {
  const procurement = JSON.parse(readFileSync('content/settings/procurement.json', 'utf8'));
  for (const page of PRIORITY_LANDING_PAGES) {
    const faq = page.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } }));
    const body = `<main id="seo-priority-page" style="max-width:980px;margin:0 auto;padding:48px 24px;font-family:Arial,sans-serif;color:#221f20"><article><p>${escapeHtml(page.eyebrow)}</p><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.lead)}</p>${page.sections.map(([heading, text]) => `<section><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(text)}</p></section>`).join('')}<section><h2>Procurement Questions</h2>${page.faq.map(([question, answer]) => `<h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p>`).join('')}</section><p><a href="/contact">Discuss Your Requirement</a></p></article></main>`;
    renderStaticRoute({
      ...page,
      alternates: `<link rel="alternate" hreflang="en" href="${SITE}${page.route}" />\n<link rel="alternate" hreflang="x-default" href="${SITE}${page.route}" />\n`,
      body: procurement[page.route.split('/')[1]] ? body.replace('</h1>', `</h1>${(() => {
        const item = procurement[page.route.split('/')[1]];
        return `<section id="product-selection"><h2>Choose a starting point</h2>${item.products.map(([label, href]) => `<p><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></p>`).join('')}<h3>What to share</h3><p>${escapeHtml(item.inputs)}</p><h3>What we will review</h3><p>${escapeHtml(item.next)}</p><p>Certification and performance must be verified for the selected model and complete configuration, not assumed for the entire range.</p></section>`;
      })()}`) : body,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'WebPage', name: page.title, description: page.description, url: `${SITE}${page.route}` },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: page.h1, item: `${SITE}${page.route}` }] },
      ],
    });
  }

  const mexicoAlternates = `<link rel="alternate" hreflang="en" href="${SITE}/global/mexico/security-doors/" />\n<link rel="alternate" hreflang="es" href="${SITE}/es/global/mexico/security-doors/" />\n<link rel="alternate" hreflang="x-default" href="${SITE}/global/mexico/security-doors/" />\n`;
  const mexicoPages = [
    {
      route: '/global/mexico/security-doors/', lang: 'en',
      title: 'Security Doors for Mexico: Manufacturer & Project Supplier | WONLY',
      description: 'Source security doors, smart locks and project entrance systems for Mexico with specification, finish, hardware, documentation and delivery support from WONLY.',
      h1: 'Security Doors and Smart Entry for Mexico',
      lead: 'A project-focused route for Mexican distributors, developers, contractors and door brands sourcing complete entrance systems from an experienced manufacturer.',
      sections: [['Specify for the Mexican Project, Not a Generic Export Model', 'Start with the project location, opening schedule, security target, door construction, finish, smart-lock functions and delivery plan.'], ['Information Required for a Mexico Quotation', 'Provide city, building use, sizes, handing, wall conditions, security and fire requirements, climate exposure, hardware, access control, quantities and delivery sequence.']],
      cta: 'Send project details',
    },
    {
      route: '/es/global/mexico/security-doors/', lang: 'es',
      title: 'Puertas de seguridad para México: fabricante y proveedor | WONLY',
      description: 'Compre puertas de seguridad, cerraduras inteligentes y sistemas de acceso para proyectos en México con soporte técnico, documental y logístico de WONLY.',
      h1: 'Puertas de seguridad y acceso inteligente para México',
      lead: 'Una ruta de compra para distribuidores, desarrolladores, contratistas y marcas mexicanas que buscan sistemas de entrada completos directamente del fabricante.',
      sections: [['Especifique para el proyecto en México, no un modelo genérico', 'Empiece por ciudad, cuadro de huecos, nivel de seguridad, construcción, acabado, funciones inteligentes y plan de entrega.'], ['Datos necesarios para cotizar en México', 'Incluya ciudad, uso, medidas, mano, muro, seguridad, fuego, clima, herrajes, control de acceso, cantidades y secuencia de entrega.']],
      cta: 'Enviar datos del proyecto',
    },
  ];
  for (const page of mexicoPages) {
    const body = `<main id="seo-mexico-page" style="max-width:980px;margin:0 auto;padding:48px 24px;font-family:Arial,sans-serif;color:#221f20"><article><p>Mexico Market</p><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.lead)}</p>${page.sections.map(([heading, text]) => `<section><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(text)}</p></section>`).join('')}<p><a href="${page.lang === 'es' ? '/es/contact/' : '/contact/'}">${escapeHtml(page.cta)}</a></p></article></main>`;
    renderStaticRoute({
      ...page,
      body,
      alternates: mexicoAlternates,
      jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: page.h1, description: page.description, url: `${SITE}${page.route}`, inLanguage: page.lang },
    });
  }

  const published = readdirSync(ARTICLE_DIR)
    .filter((name) => /^[-a-z0-9]+\.md$/i.test(name))
    .map((name) => parseArticle(path.join(ARTICLE_DIR, name)))
    .filter((article) => article.meta.slug && article.meta.date && article.meta.date <= TODAY)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
  const insightsTitle = 'News & Insights — Security Door & Smart Lock Guides | WONLY';
  const insightsDescription = 'WONLY News & Insights: buying guides, product technology, market outlooks and company updates for security door and smart lock distributors and project buyers.';
  const articleLinks = published.map(({ meta }) => `<article><p>${escapeHtml(meta.category)} · ${escapeHtml(meta.dateLabel || meta.date)}</p><h2><a href="/insights/${escapeHtml(meta.slug)}/">${escapeHtml(meta.title)}</a></h2><p>${escapeHtml(meta.excerpt)}</p></article>`).join('');
  const insightAlternates = [...LOCALES.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${locale === 'en' ? '' : `/${locale}`}/insights/" />`), `<link rel="alternate" hreflang="x-default" href="${SITE}/insights/" />`].join('\n');
  renderStaticRoute({
    route: '/insights/',
    title: insightsTitle,
    description: insightsDescription,
    alternates: `${insightAlternates}\n`,
    body: `<main id="seo-insights-index" style="max-width:1100px;margin:0 auto;padding:48px 24px;font-family:Arial,sans-serif;color:#221f20"><header><p>News & Insights</p><h1>Guides, Technology & Market Insight</h1><p>Practical knowledge for security door and smart lock distributors, project buyers and partners.</p></header><section>${articleLinks}</section></main>`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Blog', name: 'WONLY News & Insights', url: `${SITE}/insights/`, description: insightsDescription },
  });
  console.log(`postbuild: generated ${PRIORITY_LANDING_PAGES.length + 1} English priority route shells and 2 Mexico market shells`);
}


// Keep article destinations useful before React loads, including the routes
// that otherwise fall through to the generic homepage document.
function renderArticleDestinationPages() {
  const core = {
    '/about': ['About WONLY', 'WONLY researches, designs and manufactures security doors, interior doors and smart locks for distributors and project buyers.'],
    '/global-strategy': ['Global Strategy', 'WONLY works with distributors, contractors and developers through regional partnerships and local project support.'],
    '/manufacturing-rd': ['Manufacturing & R&D', 'WONLY combines automated manufacturing, research and development, quality inspection and OEM/ODM project engineering.'],
    '/products/entrance-door': ['Entrance Doors', 'Explore WONLY entrance door options for villas, apartments and projects, including metal security doors and smart doors.'],
    '/products/security-doors/x70': ['WONLY X70 Robotic Security Door', 'Explore the X70 series of robotic residential entrances, including connected access and automatic locking.'],
    '/products/wooden-doors': ['Wooden Interior Doors', 'Explore WONLY wooden interior door series, including minimalist, solid wood, PVC and custom project options.'],
    '/products/whole-house': ['Whole-House Smart Home', 'Explore how WONLY doors, smart locks, windows, sensors and home controls work together.'],
  };
  const localizedSeo = readFileSync('src/lib/seo-locales.ts', 'utf8');
  for (const [basePath, english] of Object.entries(core)) {
    const routeFor = (locale) => `${locale === 'en' ? '' : '/' + locale}${basePath}/`;
    const alternates = [
      ...LOCALES.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${routeFor(locale)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${SITE}${routeFor('en')}" />`,
    ].join('\n');
    for (const locale of LOCALES) {
      const route = routeFor(locale);
      if (locale === 'en') {
        writePage(route, locale, english[0], english[0] + ' | WONLY', english[1], alternates);
        continue;
      }
      const blockStart = localizedSeo.indexOf(`\n  ${locale}: {`);
      const blockEnd = localizedSeo.indexOf('\n  },', blockStart);
      const line = localizedSeo.slice(blockStart, blockEnd).split('\n').find((line) => line.trim().startsWith(`"${basePath}":`));
      const fields = line?.match(/title: "([^"]+)", description: "([^"]+)"/);
      if (!fields) throw new Error(`Missing destination SEO for ${route}`);
      const [, title, description] = fields;
      writePage(route, locale, title.split(' | ')[0], title, description, alternates);
    }
  }
  const intentSource = readFileSync('IntentLandingPage.tsx', 'utf8');
  for (const basePath of ['/solutions/hotel-security-doors', '/solutions/villa-security-doors', '/products/security-doors/cast-aluminium', '/global/saudi-arabia/security-doors']) {
    const start = intentSource.indexOf(`path: "${basePath}"`);
    const entry = intentSource.slice(start, intentSource.indexOf('\n  },', start));
    const title = entry.match(/\btitle: "([^"]+)"/)?.[1];
    const description = entry.match(/\bdescription: "([^"]+)"/)?.[1];
    const heading = entry.match(/\bh1: "([^"]+)"/)?.[1];
    const lead = entry.match(/\blead: "([^"]+)"/)?.[1];
    if (!title || !description || !heading || !lead) throw new Error(`Missing destination SEO for ${basePath}`);
    const route = basePath + '/';
    const alternates = ['en', 'x-default'].map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${route}" />`).join('\n');
    writePage(route, 'en', heading, title, description, alternates, lead);
  }

  function writePage(route, lang, heading, title, description, alternates, lead = '') {
    const body = `<main><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(description)}</p>${lead ? `<p>${escapeHtml(lead)}</p>` : ''}</main>`;
    renderStaticRoute({ route, lang, title, description, body, alternates, jsonLd: {
      '@context': 'https://schema.org', '@type': 'WebPage', name: heading, description, url: SITE + route, inLanguage: lang,
    } });
  }
}

function renderSmartLockDetails() {
  const { models, generations } = JSON.parse(readFileSync('content/settings/smart-lock-catalogue.json', 'utf8'));
  const s80Locales = JSON.parse(readFileSync('content/settings/smart-lock-s80-locales.json', 'utf8'));
  const list = (values) => `<ul>${values.map((value) => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`;
  let count = 0;

  for (const model of models) {
    const baseRoute = `/products/smart-locks/${model.slug}/`;
    const generation = generations.find((item) => item.id === model.generation);
    const image = `${SITE}/images/catalog-2026/v09-locks/${model.imageSlug ?? model.slug}.webp`;
    const diagram = `/images/catalog-2026/v09-lock-dimensions/${model.slug}.webp`;
    const locales = model.slug === 's80' ? LOCALES : ['en'];
    const localizedRoute = (locale) => `${locale === 'en' ? '' : `/${locale}`}${baseRoute}`;
    const alternates = locales.map((locale) => `<link rel="alternate" hreflang="${locale}" href="${SITE}${localizedRoute(locale)}" />`);
    alternates.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${baseRoute}" />`);

    for (const locale of locales) {
      const route = localizedRoute(locale);
      const translation = model.slug === 's80' ? s80Locales[locale] : undefined;
      const labels = translation?.labels ?? { range: 'Smart Locks', features: 'Key Features', access: 'Unlocking Methods', specs: 'Specifications', dimensions: 'Panel dimensions', diagram: 'Open full-size dimension drawing' };
      const title = translation?.title ?? `WONLY ${model.name} Smart Lock | ${generation.id} ${generation.name}`;
      const description = translation?.description ?? model.description;
      const note = translation?.note ?? model.note;
      const details = [translation?.finish ?? model.finish, translation?.display ?? model.display, model.platform, model.doorThickness, translation?.panelDimensions ?? model.panelDimensions].filter(Boolean);
      const categoryRoute = `${locale === 'en' ? '' : `/${locale}`}/products/smart-locks/#generation-${generation.id}`;
      const body = `<main style="max-width:980px;margin:0 auto;padding:48px 24px;font-family:Arial,sans-serif;color:#221f20"><p><a href="${categoryRoute}">${escapeHtml(labels.range)} · <bdi>${generation.id}</bdi></a></p><h1>${escapeHtml(model.name)}</h1><p>${escapeHtml(description)}</p><img src="${image}" alt="WONLY ${escapeHtml(model.name)}" style="max-width:100%;max-height:360px"><h2>${escapeHtml(labels.features)}</h2>${list(translation?.features ?? model.features)}<h2>${escapeHtml(labels.access)}</h2>${list(translation?.access ?? model.access)}<section id="specifications"><h2${model.slug === 's80' ? ' id="specs"' : ''}>${escapeHtml(labels.specs)}</h2>${list(details)}${note ? `<p>${escapeHtml(note)}</p>` : ''}<p><a href="${diagram}">${escapeHtml(labels.diagram)}</a></p></section></main>`;
      const jsonLd = { '@context': 'https://schema.org', '@type': 'Product', name: `WONLY ${model.name} Smart Lock`, model: model.name, image, description, url: `${SITE}${route}` };
      renderStaticRoute({ route, title, description, body, jsonLd, alternates: alternates.join('\n'), lang: locale });
      count++;
    }
  }
  console.log(`postbuild: generated ${count} smart-lock catalogue model pages`);
}

let rendered = 0;
for (const locale of LOCALES) {
  const directory = locale === 'en' ? ARTICLE_DIR : path.join(ARTICLE_DIR, locale);
  for (const name of readdirSync(directory).filter((item) => /^[-a-z0-9]+\.md$/i.test(item))) {
    const article = parseArticle(path.join(directory, name));
    if (!article.meta.slug || !article.meta.date || article.meta.date > TODAY) continue;
    const { route, html } = renderArticle(article, locale);
    const expectedCanonical = `<link rel="canonical" href="${SITE}${route}" />`;
    if (!html.includes(expectedCanonical)
      || (html.match(/<h1\b/gi) || []).length !== 1
      || !html.includes('"@type":"Article"')
      || html.includes('id="static-fallback"')) {
      throw new Error(`postbuild: article SEO HTML failed canonical/H1/Article schema/fallback checks for ${route}`);
    }
    const output = path.join('dist', route.replace(/^\//, ''), 'index.html');
    mkdirSync(path.dirname(output), { recursive: true });
    writeFileSync(output, html, 'utf8');
    rendered++;
  }
}

console.log(`postbuild: generated ${rendered} scheduled article HTML files through ${TODAY}`);
renderPortugueseCorePages();
renderEnglishPriorityRoutes();
renderCommercialCoreRoutes();
renderArticleDestinationPages();
renderSmartLockDetails();

writeFileSync(src, optimizeHomeEntry(shell), 'utf8');
