// Yagona API: /api/<amal>
import { db } from '../lib/db.js';
import { register, rosterPublic, state, puzzle, answer, openPuzzle, live, liveStart, liveSubmit, tieSubmit, sinfStatus, cert, certCheck, admin, logo, HttpError } from '../lib/core.js';

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

export default async function handler(req, res) {
  const url = new URL(req.url, 'http://x');
  const q = Object.fromEntries(url.searchParams);
  const fromPath = url.pathname.replace(/^\/api\/?/, '').replace(/^index\/?/, '').replace(/\/$/, '');
  const action = q.a || fromPath || 'state';
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (db.kind === 'memory' && process.env.VERCEL) throw new HttpError(503, 'nodb');
    let out;
    if (req.method === 'GET') {
      if (action === 'state') out = await state(q);
      else if (action === 'puzzle') out = await puzzle(q);
      else if (action === 'roster') out = await rosterPublic(q);
      else if (action === 'live') out = await live(q);
      else if (action === 'sinf') out = await sinfStatus(q);
      else if (action === 'cert') out = await cert(q);
      else if (action === 'certCheck') out = await certCheck(q);
      else if (action === 'logo') {
        const data = await logo(q.s);
        if (!data) { res.statusCode = 404; return res.end(); }
        const m = data.match(/^data:([^;]+);base64,(.*)$/);
        res.setHeader('Content-Type', m[1]);
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.end(Buffer.from(m[2], 'base64'));
      } else throw new HttpError(404, 'notfound');
    } else if (req.method === 'POST') {
      const body = await readBody(req);
      if (action === 'register') out = await register(body, ip);
      else if (action === 'answer') out = await answer(body);
      else if (action === 'open') out = await openPuzzle(body);
      else if (action === 'liveStart') out = await liveStart(body);
      else if (action === 'liveSubmit') out = await liveSubmit(body);
      else if (action === 'tieSubmit') out = await tieSubmit(body);
      else if (action === 'admin') out = await admin(body, ip);
      else throw new HttpError(404, 'notfound');
    } else throw new HttpError(405, 'method');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(out));
  } catch (e) {
    const st = e instanceof HttpError ? e.status : 500;
    if (st === 500) console.error(e);
    res.statusCode = st;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: e instanceof HttpError ? e.code : 'server' }));
  }
}
