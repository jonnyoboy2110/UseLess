import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
// Verification script: SSR-render every route and sanity-check content.
// Run: node scripts/verify.mjs   (from /frontend)

const server = await createServer({
  plugins: [react()],
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

const App = (await server.ssrLoadModule('/src/App.jsx')).default;
const { NEWS_ARTICLES, NEWS_CATEGORIES } = await server.ssrLoadModule('/src/data/newsArticles.js');
const { FAQS } = await server.ssrLoadModule('/src/data/faqData.js');

const routes = [
  '/', '/solutions', '/services', '/newsroom', '/customer-reviews', '/faq', '/careers', '/about',
  ...NEWS_ARTICLES.map((a) => `/newsroom/${a.slug}`),
  '/newsroom/does-not-exist', '/nope',
];

let failures = 0;
const fail = (m) => { failures++; console.log('FAIL:', m); };

const hrefs = new Set();
const idsByRoute = {};
for (const r of routes) {
  let html;
  try {
    html = renderToString(React.createElement(StaticRouter, { location: r }, React.createElement(App)));
  } catch (e) {
    fail(`render ${r}: ${e.message}`);
    continue;
  }
  // Email addresses are exempt (the company email is specified in lowercase-domain form)
  const text = html.replace(/<[^>]+>/g, ' ').replace(/[\w.+-]+@[\w.-]+\.\w+/g, ' ');
  // Branding: any case-variant of "useless" other than the exact brand "UseLess"
  const bad = [...text.matchAll(/useless/gi)].map((m) => m[0]).filter((w) => w !== 'UseLess');
  if (bad.length) fail(`branding in ${r}: ${[...new Set(bad)].join(', ')}`);
  for (const m of html.matchAll(/href="([^"]+)"/g)) hrefs.add(m[1]);
  idsByRoute[r] = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  console.log('ok  ', r, `(${html.length} bytes)`);
}

// Internal link targets must be valid routes
const valid = new Set(routes);
for (const h of hrefs) {
  if (!h.startsWith('/') || h.startsWith('//')) continue;
  const [pathAndQuery] = h.split('#');
  const path = pathAndQuery.split('?')[0] || '/';
  if (!valid.has(path)) fail(`dangling link ${h}`);
}

// Hash targets must exist on the destination page
for (const h of hrefs) {
  if (!h.startsWith('/') || !h.includes('#')) continue;
  const [p, hash] = h.split('#');
  const route = p.split('?')[0] || '/';
  if (idsByRoute[route] && !idsByRoute[route].has(hash)) fail(`missing anchor ${h}`);
}

// Newsroom integrity: every article must be publishable
{
  const slugs = new Set();
  for (const a of NEWS_ARTICLES) {
    if (slugs.has(a.slug)) fail(`duplicate news slug ${a.slug}`);
    slugs.add(a.slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)) fail(`news slug not url-friendly: ${a.slug}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date) || Number.isNaN(Date.parse(a.date))) fail(`news ${a.slug}: bad date ${a.date}`);
    if (!NEWS_CATEGORIES.includes(a.category)) fail(`news ${a.slug}: unknown category ${a.category}`);
    if (!a.title || !a.summary || !a.author?.name || !a.body?.length) fail(`news ${a.slug}: missing title/summary/author/body`);
  }
  const newest = [...NEWS_ARTICLES].sort((x, y) => y.date.localeCompare(x.date))[0];
  console.log('newest article (featured):', newest.slug, newest.date);
}

// FAQ integrity: loop connectivity + ids
const ids = new Set(FAQS.map((f) => f.id));
for (const f of FAQS) {
  if (f.next && !ids.has(f.next)) fail(`faq ${f.id} next -> ${f.next} missing`);
  for (const r of f.related || []) if (!ids.has(r)) fail(`faq ${f.id} related -> ${r} missing`);
}
let cur = 'loop-1';
const seen = [];
do { seen.push(cur); cur = FAQS.find((f) => f.id === cur).next; } while (cur && cur !== 'loop-1' && seen.length < 30);
console.log('loop path:', seen.join(' -> '), '->', cur);
if (cur !== 'loop-1' || seen.length !== 9) fail('FAQ loop does not return to question 1 in 9 steps');

await server.close();
console.log(failures ? `\n${failures} failure(s)` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
