// Kompyuterda sinash uchun: node dev-server.js → http://localhost:3000
// Ma'lumotlar xotirada saqlanadi (Upstash sozlanmagan bo'lsa).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import handler from './api/index.js';

process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'sinov123';
const root = path.resolve('public');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.ico': 'image/x-icon', '.jpg': 'image/jpeg' };

http.createServer(async (req, res) => {
  if (req.url.startsWith('/api')) return handler(req, res);
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.statusCode = 404; return res.end('404'); }
  res.setHeader('Content-Type', types[path.extname(f)] || 'application/octet-stream');
  fs.createReadStream(f).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
