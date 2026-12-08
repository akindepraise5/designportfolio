// Local preview server.
//
//   npm run dev        serve on http://localhost:8080
//   npm run dev -- 3000   pick a port
//
// Applies the same SPA fallback vercel.json uses in production: anything
// that is not a real file serves index.html. A plain static server returns
// 404 for /work/aurevia, which makes deep links look broken locally even
// though they work once deployed.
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

createServer(async (req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);

  // Resolve inside the project only: a request for ../../ must not escape.
  const requested = path.normalize(path.join(root, url));
  const target = requested.startsWith(root) && (await isFile(requested))
    ? requested
    : path.join(root, 'index.html');

  try {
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

    res.writeHead(200, headers);
    res.end(body);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('could not read ' + path.relative(root, target));
  }
}).listen(port, () => {
  console.log(`serving ${path.basename(root)} on http://localhost:${port}`);
  console.log('SPA fallback on, matching vercel.json');
});
