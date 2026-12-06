// Renders every page to static HTML at build time so crawlers and link previews see full content.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://talentgen.co';
const DIST = path.resolve('dist');
const SSR_ENTRY = path.resolve('dist-ssr/entry-server.js');

const { render, getPosts } = await import(pathToFileURL(SSR_ENTRY).href);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ORG_REF = { '@id': `${SITE}/#organization` };

function setAttr(html, selector, attr, value) {
  const re = new RegExp(`(<${selector}[^>]*?${attr}=")[^"]*(")`);
  return html.replace(re, (_, a, b) => a + esc(value) + b);
}

function withHead(html, page) {
  if (!page.meta) return html;
  const { title, description, url, type = 'website', image, jsonld, noindex } = page.meta;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`);
  html = setAttr(html, 'meta name="description"', 'content', description);
  html = setAttr(html, 'link rel="canonical"', 'href', url);
  html = setAttr(html, 'meta property="og:type"', 'content', type);
  html = setAttr(html, 'meta property="og:url"', 'content', url);
  html = setAttr(html, 'meta property="og:title"', 'content', title);
  html = setAttr(html, 'meta property="og:description"', 'content', description);
  html = setAttr(html, 'meta name="twitter:title"', 'content', title);
  html = setAttr(html, 'meta name="twitter:description"', 'content', description);
  if (image) {
    html = setAttr(html, 'meta property="og:image"', 'content', image);
    html = setAttr(html, 'meta name="twitter:image"', 'content', image);
  }
  const ld = jsonld
    ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>`
    : '';
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => ld);
  if (noindex) html = html.replace('</title>', () => '</title>\n    <meta name="robots" content="noindex" />');
  return html;
}

const absolute = (src) => (src && src.startsWith('/') ? SITE + src : src);
const posts = getPosts();

const pages = [
  { url: '/', file: 'index.html' },
  {
    url: '/blog',
    file: 'blog/index.html',
    meta: {
      title: 'Insights | TalentGen Blog',
      description:
        'Practical thinking on strategy, operations and people for founders and leadership teams in Nigeria and across Africa.',
      url: `${SITE}/blog`,
      jsonld: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'TalentGen Insights',
        url: `${SITE}/blog`,
        publisher: ORG_REF,
      },
    },
  },
  ...posts.map((p) => ({
    url: `/blog/${p.slug}`,
    file: `blog/${p.slug}/index.html`,
    meta: {
      title: `${p.title} | TalentGen`,
      description: p.description || `${p.title}. Insights from TalentGen.`,
      url: `${SITE}/blog/${p.slug}`,
      type: 'article',
      image: p.image ? absolute(p.image) : undefined,
      jsonld: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.description || undefined,
        datePublished: p.date || undefined,
        image: p.image ? absolute(p.image) : undefined,
        author: { '@type': 'Person', name: p.author },
        publisher: ORG_REF,
        mainEntityOfPage: `${SITE}/blog/${p.slug}`,
      },
    },
  })),
  {
    url: '/404',
    file: '404.html',
    meta: {
      title: 'Page not found | TalentGen',
      description: 'This page could not be found.',
      url: `${SITE}/404`,
      noindex: true,
    },
  },
];

for (const page of pages) {
  const appHtml = render(page.url);
  const html = withHead(template, page).replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  const out = path.join(DIST, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`[prerender] ${page.url} -> dist/${page.file}`);
}

const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${SITE}/`, lastmod: today, priority: '1.0' },
  { loc: `${SITE}/blog`, lastmod: posts[0]?.date?.slice(0, 10) || today, priority: '0.8' },
  ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: p.date?.slice(0, 10) || today, priority: '0.7' })),
];
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n') +
    `\n</urlset>\n`
);
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log(`[prerender] sitemap.xml with ${urls.length} URLs`);
