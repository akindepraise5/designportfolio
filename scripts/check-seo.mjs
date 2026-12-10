// Verify the HTML a crawler receives and the metadata retained by SPA links.
// Run after npm run build:site; no deployment or external requests are needed.
import assert from 'node:assert/strict';
import { access, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';
import { createPreviewServer } from '../serve.mjs';
import { SEO_PAGES, SITE_ORIGIN, SHARED_OG_PATH, buildStructuredData } from '../src/seo.js';

const knownPaths = new Set(SEO_PAGES.map(page => page.path));
const normalizePath = pathname => pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
const exists = file => access(file).then(() => true, () => false);
const server = createPreviewServer();
const screenshots = fileURLToPath(new URL('../../.tmp/seo/', import.meta.url));
let browser;
let origin;
let checks = 0;

function verifySchema(schema, page) {
  const url = SITE_ORIGIN + page.path;
  assert.equal(schema['@context'], 'https://schema.org', `${page.path}: Schema.org context`);
  assert.ok(Array.isArray(schema['@graph']), `${page.path}: structured data graph`);
  assert.deepEqual(schema, buildStructuredData(page.path), `${page.path}: source structured data`);
  const graph = schema['@graph'];
  const ids = new Set(graph.map(entity => entity['@id']));
  assert.equal(ids.size, graph.length, `${page.path}: unique graph IDs`);
  const allowedTypes = new Set(['Person', 'WebSite', 'WebPage', 'ProfilePage', 'CreativeWork', 'BreadcrumbList']);
  for (const entity of graph) {
    assert.ok(allowedTypes.has(entity['@type']), `${page.path}: factual schema type ${entity['@type']}`);
    assert.ok(entity['@id'].startsWith(SITE_ORIGIN + '/'), `${page.path}: canonical graph ID`);
    for (const property of ['author', 'publisher', 'isPartOf', 'mainEntity', 'mainEntityOfPage', 'breadcrumb']) {
      if (entity[property]?.['@id']) assert.ok(ids.has(entity[property]['@id']), `${page.path}: resolved ${property} reference`);
    }
  }
  const person = graph.find(entity => entity['@type'] === 'Person');
  assert.equal(person.name, 'Praise Akinde');
  assert.equal(person['@id'], SITE_ORIGIN + '/#person');
  assert.equal(person.url, SITE_ORIGIN + '/');
  const webPage = graph.find(entity => entity['@id'] === url + '#webpage');
  assert.ok(webPage, `${page.path}: matching WebPage ID`);
  assert.equal(webPage.url, url);
  assert.equal(webPage.name, page.title);
  assert.equal(webPage.primaryImageOfPage.url, SITE_ORIGIN + SHARED_OG_PATH);
  if (page.path === '/') {
    assert.equal(webPage['@type'], 'ProfilePage');
  } else {
    const breadcrumb = graph.find(entity => entity['@type'] === 'BreadcrumbList');
    assert.ok(breadcrumb, `${page.path}: breadcrumb list`);
    assert.equal(breadcrumb.itemListElement[0].item, SITE_ORIGIN + '/');
    assert.equal(breadcrumb.itemListElement.at(-1).item, url);
    assert.deepEqual(breadcrumb.itemListElement.map(crumb => crumb.position), breadcrumb.itemListElement.map((_, index) => index + 1));
    for (const crumb of breadcrumb.itemListElement) assert.ok(knownPaths.has(new URL(crumb.item).pathname), `${page.path}: known breadcrumb route`);
  }
  const works = graph.filter(entity => entity['@type'] === 'CreativeWork');
  assert.equal(works.length, page.path.startsWith('/work/') ? 1 : 0, `${page.path}: case study schema only on case studies`);
}

async function readHead(page) {
  return page.evaluate(() => {
    const meta = (attribute, value) => document.querySelector(`meta[${attribute}="${value}"]`)?.getAttribute('content') ?? null;
    return {
      title: document.title,
      description: meta('name', 'description'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      robots: meta('name', 'robots'),
      ogTitle: meta('property', 'og:title'),
      ogDescription: meta('property', 'og:description'),
      ogUrl: meta('property', 'og:url'),
      ogImage: meta('property', 'og:image'),
      twitterTitle: meta('name', 'twitter:title'),
      twitterDescription: meta('name', 'twitter:description'),
      twitterImage: meta('name', 'twitter:image'),
      twitterUrl: meta('name', 'twitter:url'),
      twitterCard: meta('name', 'twitter:card'),
      schema: JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || 'null'),
      counts: {
        canonical: document.querySelectorAll('link[rel="canonical"]').length,
        ogImage: document.querySelectorAll('meta[property="og:image"]').length,
        twitterImage: document.querySelectorAll('meta[name="twitter:image"]').length,
        schema: document.querySelectorAll('script[type="application/ld+json"]').length
      }
    };
  });
}

function verifyHead(head, page) {
  const url = SITE_ORIGIN + page.path;
  assert.equal(head.title, page.title, `${page.path}: title`);
  assert.equal(head.description, page.description, `${page.path}: description`);
  assert.equal(head.canonical, url, `${page.path}: canonical`);
  assert.ok(!/noindex/i.test(head.robots || ''), `${page.path}: indexable`);
  assert.equal(head.ogTitle, page.title);
  assert.equal(head.ogDescription, page.description);
  assert.equal(head.ogUrl, url);
  assert.equal(head.ogImage, SITE_ORIGIN + SHARED_OG_PATH);
  assert.equal(head.twitterTitle, page.title);
  assert.equal(head.twitterDescription, page.description);
  assert.equal(head.twitterImage, SITE_ORIGIN + SHARED_OG_PATH);
  if (head.twitterUrl) assert.equal(head.twitterUrl, url);
  assert.equal(head.twitterCard, 'summary_large_image');
  assert.deepEqual(head.counts, { canonical: 1, ogImage: 1, twitterImage: 1, schema: 1 });
  verifySchema(head.schema, page);
}

async function localOnly(context) {
  await context.route('**/*', route => {
    const request = route.request();
    return request.url().startsWith(origin + '/') && request.resourceType() !== 'media'
      ? route.continue() : route.abort();
  });
}

async function noOverflow(page, label) {
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  assert.ok(Math.max(widths.document, widths.body) <= widths.viewport + 1, `${label}: horizontal overflow ${JSON.stringify(widths)}`);
}

async function decodeViewportImages(page, label) {
  const images = await page.evaluate(async () => {
    const visible = [...document.querySelectorAll('img')].filter(image => {
      const rect = image.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.top < innerHeight && rect.bottom > 0 && rect.left < innerWidth && rect.right > 0;
    });
    return Promise.all(visible.map(async image => {
      const url = image.currentSrc || image.src;
      try { await image.decode(); return { url, decoded: image.naturalWidth > 0 }; }
      catch { return { url, decoded: false }; }
    }));
  });
  assert.ok(images.every(image => image.decoded), `${label}: visible image sources failed to decode: ${JSON.stringify(images.filter(image => !image.decoded))}`);
}

try {
  assert.equal(SITE_ORIGIN, 'https://www.praiseakinde.dev', 'Production canonical host');
  assert.equal(SEO_PAGES.length, 11, 'All public pages covered');
  assert.equal(new Set(SEO_PAGES.map(page => page.title)).size, SEO_PAGES.length, 'Unique titles');
  assert.equal(new Set(SEO_PAGES.map(page => page.description)).size, SEO_PAGES.length, 'Unique descriptions');
  assert.ok(SEO_PAGES.every(page => page.title.trim() && page.description.trim()), 'Nonempty metadata');
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  origin = `http://127.0.0.1:${server.address().port}`;

  let executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  if (!executablePath && await exists(chromium.executablePath())) executablePath = chromium.executablePath();
  if (!executablePath && process.platform === 'win32') {
    const candidates = [
      path.join(process.env.ProgramFiles || 'C:/Program Files', 'Google/Chrome/Application/chrome.exe'),
      path.join(process.env['ProgramFiles(x86)'] || 'C:/Program Files (x86)', 'Google/Chrome/Application/chrome.exe'),
      path.join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe')
    ];
    for (const candidate of candidates) if (await exists(candidate)) { executablePath = candidate; break; }
  }
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  const sourceContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await mkdir(screenshots, { recursive: true });
  await localOnly(sourceContext);
  const sources = new Map();

  for (const metadata of SEO_PAGES) {
    const page = await sourceContext.newPage();
    const response = await page.goto(origin + metadata.path, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, `${metadata.path}: source HTTP status`);
    assert.match(response.headers()['content-type'], /text\/html/);
    await page.evaluate(() => document.fonts.ready);
    const head = await readHead(page);
    verifyHead(head, metadata);
    const body = await page.evaluate(() => ({
      mainText: document.querySelector('main')?.innerText || '',
      h1: [...document.querySelectorAll('h1')].map(heading => {
        let visible = true;
        for (let node = heading; node instanceof Element; node = node.parentElement) {
          const css = getComputedStyle(node);
          if (css.display === 'none' || css.visibility === 'hidden' || Number(css.opacity) === 0) visible = false;
        }
        return { text: heading.innerText, visible, width: heading.getBoundingClientRect().width };
      }),
      ids: [...document.querySelectorAll('[id]')].map(element => element.id),
      links: [...document.querySelectorAll('a[href]')].map(element => element.getAttribute('href'))
    }));
    assert.ok(body.mainText.trim().length >= 500, `${metadata.path}: substantive content without JavaScript`);
    assert.equal(body.h1.length, 1, `${metadata.path}: exactly one H1`);
    assert.ok(body.h1[0].text.trim() && body.h1[0].visible && body.h1[0].width > 0, `${metadata.path}: visible H1 without JavaScript`);
    sources.set(metadata.path, { head, ids: new Set(body.ids), links: body.links });
    if (metadata.path === '/') {
      await decodeViewportImages(page, 'Home desktop screenshot');
      await page.screenshot({ path: path.join(screenshots, 'nojs-home-1440.png') });
      await page.setViewportSize({ width: 390, height: 1000 });
      await decodeViewportImages(page, 'Home mobile screenshot');
      await page.screenshot({ path: path.join(screenshots, 'nojs-home-390.png') });
    } else if (metadata.path === '/work/ewave') {
      await decodeViewportImages(page, 'Ewave desktop screenshot');
      await page.screenshot({ path: path.join(screenshots, 'nojs-ewave-1440.png') });
    }
    await page.close();
    checks++;
    console.log(`  Passed source HTML: ${metadata.path}`);
  }

  const assets = new Set();
  for (const [pathname, source] of sources) {
    for (const href of source.links) {
      assert.ok(href.trim(), `${pathname}: nonempty link`);
      const target = new URL(href, SITE_ORIGIN + pathname);
      assert.ok(!['javascript:', 'data:'].includes(target.protocol), `${pathname}: valid link protocol`);
      if (target.origin !== SITE_ORIGIN && target.origin !== 'https://praiseakinde.dev') continue;
      if (target.pathname.startsWith('/assets/')) { assets.add(target.pathname + target.search); continue; }
      const targetPath = normalizePath(target.pathname);
      assert.ok(knownPaths.has(targetPath), `${pathname}: known internal link ${href}`);
      if (target.hash) assert.ok(sources.get(targetPath).ids.has(decodeURIComponent(target.hash.slice(1))), `${pathname}: existing fragment ${href}`);
    }
  }
  for (const asset of assets) assert.equal((await sourceContext.request.get(origin + asset)).status(), 200, `Linked asset ${asset}`);
  checks++;
  console.log(`  Passed internal links and ${assets.size} linked assets`);

  for (const pathname of ['/does-not-exist', '/work/unknown', '/about/extra', '/assets/missing.png']) {
    const page = await sourceContext.newPage();
    const response = await page.goto(origin + pathname, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 404, `${pathname}: actual HTTP 404`);
    assert.match(response.headers()['content-type'], /text\/html/, `${pathname}: readable 404 HTML`);
    assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/i, `${pathname}: noindex`);
    assert.equal(await page.locator('h1').count(), 1);
    await page.close();
  }
  checks++;
  console.log('  Passed unknown routes and missing asset 404s');

  const image = await sourceContext.request.get(origin + SHARED_OG_PATH);
  assert.equal(image.status(), 200, 'OG image HTTP 200');
  assert.match(image.headers()['content-type'], /^image\/png\b/, 'OG MIME');
  const png = await image.body();
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], 'OG PNG signature');
  assert.equal(png.readUInt32BE(16), 1200); assert.equal(png.readUInt32BE(20), 630);
  checks++;
  console.log('  Passed OG image MIME and 1200×630 dimensions');

  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  await localOnly(context);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const checkRuntime = async pathname => {
    const metadata = SEO_PAGES.find(item => item.path === pathname);
    await page.waitForFunction(expected => document.querySelector('link[rel="canonical"]')?.getAttribute('href') === expected, SITE_ORIGIN + pathname);
    await page.locator('#main h1').waitFor();
    const head = await readHead(page);
    verifyHead(head, metadata);
    assert.deepEqual(head, sources.get(pathname).head, `${pathname}: runtime matches source metadata/schema`);
    assert.equal(await page.locator('h1').count(), 1, `${pathname}: one H1 after mounting`);
  };
  await page.goto(origin + '/work/ewave', { waitUntil: 'domcontentloaded' });
  await checkRuntime('/work/ewave');
  await page.evaluate(() => { window.__seoNavigationSentinel = true; });
  await page.locator('.case-bar a[href="/work/ewave/full"]').click();
  await checkRuntime('/work/ewave/full');
  assert.ok(await page.evaluate(() => window.__seoNavigationSentinel), 'Full case study uses SPA navigation');
  await page.locator('.case-bar a[href="/"]').click();
  await checkRuntime('/');
  await page.locator('header nav a[href="/about"]').click();
  await checkRuntime('/about');
  await page.locator('header nav a[href="/resume"]').click();
  await checkRuntime('/resume');
  await page.locator('header a[aria-label="Praise Akinde, home"]').click();
  await checkRuntime('/');
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForFunction(() => window.scrollY > 0);
  await page.locator('header a[aria-label="Praise Akinde, home"]').click();
  await checkRuntime('/');
  await page.waitForFunction(() => window.scrollY === 0);
  assert.equal(await page.evaluate(() => window.scrollY), 0, 'Home brand link returns a scrolled visitor to the top');
  assert.ok(await page.evaluate(() => window.__seoNavigationSentinel), 'About/Resume retain SPA navigation');
  assert.deepEqual(errors, [], 'No browser JavaScript errors');
  checks++;
  console.log('  Passed Ewave short → full → home → About → Resume link navigation and schema');

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const pathname of ['/', '/work/ewave']) {
      await page.goto(origin + pathname, { waitUntil: 'domcontentloaded' });
      await checkRuntime(pathname);
      await page.evaluate(() => document.fonts.ready);
      await noOverflow(page, `${pathname} at ${width}px`);
    }
  }
  assert.deepEqual(errors, [], 'No errors after viewport checks');
  checks++;
  console.log('  Passed 1440px and 390px horizontal overflow checks');
  console.log(`\n  SEO checks passed: ${checks} groups, ${SEO_PAGES.length} pages, JavaScript off and on.`);
} finally {
  await browser?.close();
  if (server.listening) await new Promise(resolve => server.close(resolve));
}
