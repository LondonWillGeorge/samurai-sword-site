// Build-time SEO / AI-discoverability plugin.
//
// The site is a client-rendered React app, so crawlers that don't run
// JavaScript (most AI crawlers, link previewers) only see index.html. This
// plugin generates, from src/data/schools.ts:
//   - schema.org JSON-LD (organisation + one SportsActivityLocation per school)
//   - a <noscript> text summary of the schools, grouped by region
//   - /sitemap.xml and /llms.txt (build only)
// so every school location is visible without running the app.

import type { Plugin } from 'vite';
import { schools, type School } from './src/data/schools';

const SITE = 'https://tenshinwarrior.com/';
const EMAIL = 'tenshinryu@hotmail.co.uk';
const PHONE = '+447715255150';

const PUBLIC_ROUTES = [
  '',
  'schools',
  'free-trial',
  'instructors',
  'instructors/shihan-selvey',
  'instructors/renshi-nikandrovs',
  'lineage',
  'lineage/ogawa-kinnosuke',
  'lineage/abbe-kenshiro',
  'lineage/otani-tomio',
  'events',
  'events/seminar2026',
  'gallery',
  'videos',
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Regions in the order they should be listed. */
const regions = [...new Set(schools.map((s) => s.region))];

/** Ends text with a full stop unless it already ends in punctuation. */
const sentence = (t: string) => (/[.!?]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);

const placeLabel = (s: School) => (s.region === 'South London' ? `${s.locality}, South London` : `${s.locality}, ${s.region}`);

function jsonLd() {
  const orgId = `${SITE}#organization`;
  const schoolNodes = schools.map((s) => ({
    '@type': 'SportsActivityLocation',
    '@id': `${SITE}schools#${slug(s.name)}`,
    name: s.name,
    alternateName: `Tenshin Warrior Iaido classes in ${s.locality}`,
    description: `Traditional Japanese swordsmanship (Tenshin Ryu Iaido, Iaijutsu) and Kobudo classes in ${placeLabel(s)}, taught by ${s.instructor}. ${sentence(s.schedule)} Beginners welcome, free trial lesson.`,
    url: `${SITE}schools`,
    parentOrganization: { '@id': orgId },
    email: EMAIL,
    telephone: PHONE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.streetAddress,
      addressLocality: s.locality,
      addressRegion: s.region === 'South London' ? 'London' : s.region,
      postalCode: s.postcode,
      addressCountry: 'GB',
    },
    areaServed: s.areaServed.map((name) => ({ '@type': 'Place', name })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${s.day}`,
      opens: s.opens,
      ...(s.closes ? { closes: s.closes } : {}),
      ...(s.startsOn ? { validFrom: s.startsOn } : {}),
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsOrganization',
        '@id': orgId,
        name: 'Tenshin Warrior',
        alternateName: ['Tenshin Ryu', '天心流', '天心武士', 'Yodokan'],
        url: SITE,
        image: `${SITE}og-image.jpg`,
        email: EMAIL,
        telephone: PHONE,
        sport: ['Iaido', 'Iaijutsu', 'Kenjutsu', 'Kobudo'],
        description:
          'Tenshin Warrior teaches Tenshin Ryu, a 550 year old style of Japanese swordsmanship (Iaido, Iaijutsu) and Kobudo, at Yodokan schools in South London, West Sussex, Kent and Herefordshire. Complete beginners and experienced martial artists welcome; free trial lesson.',
        areaServed: [...regions.map((name) => ({ '@type': 'AdministrativeArea', name }))],
        knowsAbout: ['Iaido', 'Iaijutsu', 'Kenjutsu', 'Kobudo', 'Samurai sword', 'Katana', 'Budo', 'Japanese martial arts'],
        subOrganization: schoolNodes.map((n) => ({ '@id': n['@id'] })),
      },
      ...schoolNodes,
    ],
  };
}

function noscriptHtml() {
  const sections = regions
    .map((region) => {
      const items = schools
        .filter((s) => s.region === region)
        .map(
          (s) =>
            `<li><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.locality)}) – ${escapeHtml(s.address)}. ${escapeHtml(sentence(s.schedule))} Instructor: ${escapeHtml(s.instructor)}.</li>`,
        )
        .join('');
      return `<h2>Iaido &amp; samurai sword classes in ${escapeHtml(region)}</h2><ul>${items}</ul>`;
    })
    .join('');
  return (
    `<h1>Tenshin Warrior – Japanese sword (Iaido) classes in South London, West Sussex, Kent and Herefordshire</h1>` +
    `<p>Tenshin Ryu 天心流 is a 550 year old style of Japanese swordsmanship. We teach Iaido, Iaijutsu and Kobudo. Complete beginners and experienced martial artists welcome – <a href="/free-trial">book a free trial lesson</a>. Email ${EMAIL} or call 07715 255150.</p>` +
    sections +
    `<p><a href="/schools">All schools</a> · <a href="/instructors">Instructors</a> · <a href="/lineage">Lineage</a> · <a href="/events">Events</a></p>`
  );
}

function llmsTxt() {
  const lines = [
    '# Tenshin Warrior',
    '',
    '> Tenshin Warrior teaches Tenshin Ryu (天心流), a 550 year old style of Japanese swordsmanship — Iaido, Iaijutsu and Kobudo — at Yodokan schools in South London, West Sussex, Kent and Herefordshire, UK. Complete beginners and experienced martial artists are welcome, and the first lesson is a free trial.',
    '',
    `Contact: ${EMAIL} · 07715 255150 · Free trial: ${SITE}free-trial`,
    '',
    '## Schools',
    '',
  ];
  for (const region of regions) {
    lines.push(`### ${region}`, '');
    for (const s of schools.filter((x) => x.region === region)) {
      lines.push(`- **${s.name}** (${s.locality}): ${s.address}. ${sentence(s.schedule)} Instructor: ${s.instructor}.`);
    }
    lines.push('');
  }
  lines.push(
    '## Pages',
    '',
    `- [Schools and class times](${SITE}schools)`,
    `- [Free trial lesson](${SITE}free-trial)`,
    `- [Instructors](${SITE}instructors)`,
    `- [Lineage of Tenshin Ryu](${SITE}lineage)`,
    `- [Events and seminars](${SITE}events)`,
    '',
  );
  return lines.join('\n');
}

function sitemapXml() {
  const urls = PUBLIC_ROUTES.map((r) => `  <url><loc>${SITE}${r}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function seoPlugin(): Plugin {
  return {
    name: 'tenshin-seo',
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          // Escape "<" so the JSON can never close the script tag early.
          children: JSON.stringify(jsonLd()).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
        { tag: 'noscript', children: noscriptHtml(), injectTo: 'body-prepend' },
      ];
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml() });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
    },
  };
}
