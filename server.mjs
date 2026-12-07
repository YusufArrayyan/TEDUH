import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/app.css', ['app.css', 'text/css']],
  ['/sw.js', ['sw.js', 'text/javascript']],
  ['/manifest.webmanifest', ['manifest.webmanifest', 'application/manifest+json']],
  ['/teduh-logo.svg', ['teduh-logo.svg', 'image/svg+xml']],
  ['/teduh-ikon.svg', ['teduh-ikon.svg', 'image/svg+xml']],
  ['/teduh-ikon.png', ['teduh-ikon.png', 'image/png']],
  ['/newsreader.woff2', ['newsreader.woff2', 'font/woff2']],
  ['/inter.woff2', ['inter.woff2', 'font/woff2']]
]);

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const asset = assets.get(path);
  response.setHeader('X-Content-Type-Options', 'nosniff');
  if (!asset) {
    response.writeHead(404).end('Halaman tidak ditemukan.');
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const [file, type] = asset;
  try {
    const body = await readFile(new URL('./public/' + file, import.meta.url));
    response.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch {
    response.writeHead(500).end('Berkas belum tersedia.');
  }
}).listen(Number(process.env.PORT || 3000), '0.0.0.0', () => console.log('TEDUH siap.'));
