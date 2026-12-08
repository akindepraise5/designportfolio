// Local preview server.
//
//   npm run dev        serve on http://localhost:8080
//   npm run dev -- 3000   pick a port
//
// Matches production's clean HTML URLs and actual 404 responses. The client
// router still handles navigation after the initial static page has loaded.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import process from 'node:process';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.argv[2]) || 8080;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const isFile = async (p) => {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
};

export function createPreviewServer() {
return createServer(async (req, res) => {
  try {
    const parsed = new URL(req.url || '/', 'http://localhost');
    const url = decodeURIComponent(parsed.pathname);
    const clean = url === '/index.html' ? '/' : url.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    if (clean !== url && !url.startsWith('/assets/')) {
      res.writeHead(308, { Location: clean + parsed.search }); res.end(); return;
    }
    // Resolve inside the project only; include a separator in the boundary.
    const requested = path.resolve(root, '.' + url);
    const withinRoot = requested === root || requested.startsWith(root + path.sep);
    const candidates = url === '/' ? [path.join(root, 'index.html')] : [requested, requested + '.html'];
    let target = null;
    if (withinRoot) {
      for (const candidate of candidates) if (await isFile(candidate)) { target = candidate; break; }
    }
    const status = target && !['/404', '/404.html'].includes(url) ? 200 : 404;
    target ||= path.join(root, '404.html');
    const body = await readFile(target);
    const headers = {
      'Content-Type': TYPES[path.extname(target).toLowerCase()] || 'application/octet-stream',
      // No caching: a rebuild should show up on refresh, not on a hard reload.
      'Cache-Control': 'no-store',
      'Accept-Ranges': 'bytes'
    };

    // Byte ranges, as Vercel serves them. Browsers fetch larger videos in
    // ranges and refuse to play them from a server that ignores the header.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range) {
      const size = body.length;
      let start = range[1] === '' ? size - Number(range[2]) : Number(range[1]);
      let end = range[1] !== '' && range[2] !== '' ? Number(range[2]) : size - 1;
      end = Math.min(end, size - 1);
      if (start >= size || start > end || start < 0) {
        res.writeHead(416, { 'Content-Range': `bytes */${size}` });
        res.end();
        return;
      }
      res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
      res.end(body.subarray(start, end + 1));
      return;
    }

    res.writeHead(status, headers);
    res.end(body);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Could not read the requested page. Run npm run build:site first.');
  }
});
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) createPreviewServer().listen(port, () => {
  console.log(`serving ${path.basename(root)} on http://localhost:${port}`);
  console.log('Clean HTML URLs and 404 responses, matching vercel.json');
});
