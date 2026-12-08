// Generate the same public content for readers and crawlers, without waiting
// for JavaScript. Outputs are committed because production is a static host.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { SITE_ORIGIN, SHARED_OG_PATH, SEO_PAGES, buildStructuredData, getPageSeo } from './src/seo.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const readOptional = file => readFile(file, 'utf8').catch(() => '');

function pageDocument(template, page, content) {
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  const meta = (attribute, name, value) => {
    const pattern = new RegExp(`<meta\\b[^>]*\\b${attribute}="${name}"[^>]*>`);
    if (!pattern.test(html)) throw new Error(`Missing metadata slot: ${name}`);
    html = html.replace(pattern, tag => tag.replace(/content="[^"]*"/, `content="${escapeHtml(value)}"`));
  };
  meta('name', 'description', page.description);
  meta('name', 'robots', 'index, follow, max-image-preview:large');
  for (const prefix of ['og', 'twitter']) {
    meta(prefix === 'og' ? 'property' : 'name', `${prefix}:title`, page.title);
    meta(prefix === 'og' ? 'property' : 'name', `${prefix}:description`, page.description);
    meta(prefix === 'og' ? 'property' : 'name', `${prefix}:image`, SITE_ORIGIN + SHARED_OG_PATH);
  }
  meta('property', 'og:url', SITE_ORIGIN + page.path);
  html = html.replace(/<link\b[^>]*rel="canonical"[^>]*>/, tag => tag.replace(/href="[^"]*"/, `href="${SITE_ORIGIN + page.path}"`));
  html = html.replace(/<script id="page-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="page-structured-data" type="application/ld+json">${json(buildStructuredData(page.path))}</script>`);
  const slot = /<!-- APP_CONTENT_START -->[\s\S]*?<!-- APP_CONTENT_END -->/;
  if (!slot.test(html)) throw new Error('Missing static content slot');
  return html.replace(slot, `<!-- APP_CONTENT_START -->\n${content}\n<!-- APP_CONTENT_END -->`);
}

export async function prerender() {
  const template = await readFile(path.join(root, 'index.html'), 'utf8');
  // A fresh app render on each path avoids taking snapshots of old exports.
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (getPageSeo(pathname)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(template);
        return;
      }
      const file = path.resolve(root, '.' + pathname);
      if (!file.startsWith(root + path.sep)) { res.writeHead(404); res.end(); return; }
      const types = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch { if (!res.headersSent) res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    let executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
    // Use the installed Chrome on Windows if Playwright's browser isn't present.
    if (!executablePath) {
      const managed = chromium.executablePath();
      if (await access(managed).then(() => true, () => false)) executablePath = managed;
      else if (process.platform === 'win32') {
        const chrome = path.join(process.env.ProgramFiles || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe');
        if (await access(chrome).then(() => true, () => false)) executablePath = chrome;
      }
    }
    browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', colorScheme: 'light' });
    await context.route('**/*', route => {
      const request = route.request();
      if (!request.url().startsWith(origin + '/') || request.resourceType() === 'media') return route.abort();
      return route.continue();
    });
    const output = [];
    for (const pageMeta of SEO_PAGES) {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(origin + pageMeta.path, { waitUntil: 'domcontentloaded' });
      await page.locator('#main h1').waitFor();
      await page.waitForFunction(expected => document.title === expected, pageMeta.title);
      await page.evaluate(() => document.fonts.ready);
      if (errors.length) throw new Error(`${pageMeta.path}: ${errors.join('; ')}`);
      const content = await page.locator('#root').innerHTML();
      if (content.includes('class="boot"') || !/<h1\b/.test(content)) throw new Error(`Incomplete snapshot: ${pageMeta.path}`);
      const filename = pageMeta.path === '/' ? 'index.html' : `${pageMeta.path.slice(1)}.html`;
      output.push({ path: pageMeta.path, filename, html: pageDocument(template, pageMeta, content) });
      await page.close();
    }
    const previousSitemap = await readOptional(path.join(root, 'sitemap.xml'));
    const oldDates = new Map([...previousSitemap.matchAll(/<url>\s*<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)].map(match => [new URL(match[1]).pathname, match[2]]));
    const today = new Date().toISOString().slice(0, 10);
    const sitemap = [];
    for (const page of output) {
      const file = path.join(root, page.filename);
      const previous = await readOptional(file);
      const lastmod = previous === page.html && oldDates.has(page.path) ? oldDates.get(page.path) : today;
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, page.html);
      sitemap.push(`  <url><loc>${SITE_ORIGIN + page.path}</loc><lastmod>${lastmod}</lastmod></url>`);
    }
    await writeFile(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.join('\n')}\n</urlset>\n`);
    await writeFile(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
    await writeFile(path.join(root, '404.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Page not found | Praise Akinde</title><link rel="icon" href="/assets/favicon.ico"><style>body{margin:0;background:#0B0B0C;color:#F5F5F7;font:18px/1.6 system-ui,sans-serif}main{max-width:720px;margin:15vh auto;padding:32px}p{color:#AEAEB2}h1{font-size:clamp(40px,7vw,72px);line-height:1.1;letter-spacing:-.04em}a{display:inline-block;color:#F5F5F7;margin:12px 24px 12px 0;text-underline-offset:5px}a:focus-visible{outline:2px solid #9B7BFF;outline-offset:6px}</style></head><body><main><p>Praise Akinde · 404</p><h1>That page isn’t here.</h1><p>Explore my product design and design engineering work, or learn more about me.</p><nav aria-label="Find a page"><a href="/">View selected work</a><a href="/about">About me</a><a href="/resume">Resume</a></nav></main></body></html>\n`);
    console.log(`  Prerendered ${output.length} crawlable pages, sitemap, robots.txt and 404.html`);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await prerender();
