// Loyiha mantig'i: kunlar, ro'yxatdan o'tish, javoblar, archa, reyting, admin.
import crypto from 'node:crypto';
import { db } from './db.js';
import { PUZZLES, DAYS } from '../data/puzzles.js';
import { isCorrect, isBad, cleanName, validName, canon } from './text.js';

export const CLASSES = ['7-A', '7-B', '8-A', '8-B', '9-A', '9-B', '10-A', '10-B', '11-A', '11-B'];
const START = Date.UTC(2026, 11, 12, 3, 0, 0); // 12-dekabr 08:00 Toshkent (UTC+5)
const DAY = 86400000;
const BASE = 10, GOLD_BONUS = 5, STREAK_BONUS = 5;

export const DEFAULT_CFG = {
  threshold: 30, goldTop: 50, final: false, testDay: null, paused: false, closeHour: 22, timerMin: 3,
  classes: {
    '7-A': { size: 20, teacher: "Tursunova Gözalxon Baxodir qizi" },
    '7-B': { size: 20, teacher: 'Şeraliyeva Muxabbat Payziraxmanovna' },
    '8-A': { size: 20, teacher: 'Ergaşeva Nozima' },
    '8-B': { size: 22, teacher: 'Pulatova Lola Uktamovna' },
    '9-A': { size: 20, teacher: 'Mirzayev Nodirjon' },
    '9-B': { size: 19, teacher: 'Elova Nargis Araşovna' },
    '10-A': { size: 20, teacher: 'Mustoqova Dilafruz Xazratqulovna' },
    '10-B': { size: 20, teacher: 'Madaminov Javlon Baxtiyorovich' },
    '11-A': { size: 18, teacher: 'Kudratova Iroda Musurmonovna' },
    '11-B': { size: 21, teacher: 'Ismatova Munojat Saydullayevna' },
  },
  look: {
    gold: '#f0c35a', teal: '#2bb3c0', bg: '#0a1633',
    title: { uz: 'Mirzo Uluğbek arçasi', ru: 'Ёлка Мирзо Улугбека' },
    sub: { uz: 'Mirzo Uluğbek nomidagi ixtisoslaştirilgan maktab', ru: 'Специализированная школа имени Мирзо Улугбека' },
    notice: { uz: '', ru: '' },
    logoSite: false, logoCert: false,
  },
};

const lang = (cls) => (cls.endsWith('-B') ? 'ru' : 'uz');
const grade = (cls) => Number(cls.split('-')[0]);
const hash = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const rid = (n) => crypto.randomBytes(n).toString('base64url').replace(/[-_]/g, 'x').slice(0, n);
const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from(crypto.randomBytes(6), (b) => CODE_ABC[b % CODE_ABC.length]).join('');

export class HttpError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
const fail = (status, code) => { throw new HttpError(status, code); };

export async function getCfg() {
  const c = (await db.get('cfg')) || {};
  const d = DEFAULT_CFG;
  const classes = {};
  for (const k of CLASSES) classes[k] = { ...d.classes[k], ...((c.classes || {})[k] || {}) };
  const lk = c.look || {};
  return {
    ...d, ...c, classes,
    look: { ...d.look, ...lk, title: { ...d.look.title, ...(lk.title || {}) }, sub: { ...d.look.sub, ...(lk.sub || {}) }, notice: { ...d.look.notice, ...(lk.notice || {}) } },
  };
}

// Hozirgi kun: 1..14 ochiq kun, 0 — hali boshlanmagan, 15 — tugagan.
export function clock(cfg, now = Date.now()) {
  if (cfg.testDay) {
    // Sinov rejimi: jumboq bugun belgilangan soatgacha ochiq (Toshkent vaqti)
    const ch = Math.max(9, Math.min(32, Number(cfg.closeHour) || 22));
    const tz = 5 * 3600000;
    let until = Math.floor((now + tz) / DAY) * DAY + ch * 3600000 - tz;
    if (until <= now) until += DAY;
    return { day: Number(cfg.testDay), test: true, closesAt: until, answerUntil: until, opensAt: null };
  }
  const d = Math.floor((now - START) / DAY) + 1;
  if (d < 1) return { day: 0, opensAt: START, closesAt: null, answerUntil: null };
  if (d > DAYS) return { day: DAYS + 1, opensAt: null, closesAt: null, answerUntil: null };
  const dayStart = START + (d - 1) * DAY;
  const ch = Math.max(9, Math.min(32, Number(cfg.closeHour) || 22));
  return { day: d, closesAt: dayStart + DAY, answerUntil: dayStart + (ch - 8) * 3600000, opensAt: null };
}
const timerMs = (cfg) => Math.max(0, Number(cfg.timerMin) || 0) * 60000;
// Natijasi e'lon qilingan (yopilgan) kunlar soni
const closedDays = (cfg, ck) => (cfg.final ? DAYS : Math.min(DAYS, Math.max(0, ck.day - 1)));

async function puzzleFor(day, gr) {
  const base = PUZZLES[day - 1];
  const p = base.g[gr];
  const o = await db.get(`pz:${day}:${gr}`);
  if (!o) return { cat: base.cat, ...p };
  return {
    cat: base.cat,
    q: { ...p.q, ...(o.q || {}) }, hint: { ...p.hint, ...(o.hint || {}) },
    show: { ...p.show, ...(o.show || {}) }, a: o.a && o.a.length ? o.a : p.a,
  };
}

async function auth(body) {
  const id = String(body.id || ''), tok = String(body.tok || '');
  if (!/^u[A-Za-z0-9]{10}$/.test(id) || !tok) fail(401, 'auth');
  const u = await db.get('u:' + id);
  if (!u || u.th !== hash(tok)) fail(401, 'auth');
  return u;
}

// Qisqa kesh: bir necha soniya ichidagi takroriy so'rovlar bazaga bormaydi (bepul tarif chegarasi uchun)
const cache = { t: 0, users: null, counts: null };
const bust = () => { cache.t = 0; };
async function cachedUsers() {
  if (cache.users && Date.now() - cache.t < 8000) return cache.users;
  cache.users = await allUsers();
  cache.counts = await db.mget(...Array.from({ length: DAYS }, (_, i) => 'ok:' + (i + 1)), ...Array.from({ length: DAYS }, (_, i) => 'an:' + (i + 1)));
  cache.t = Date.now();
  return cache.users;
}

async function allUsers() {
  const ids = await db.smembers('users');
  const list = (await db.mget(...ids.map((i) => 'u:' + i))).filter(Boolean);
  return list.sort((a, b) => a.created - b.created);
}

// Foydalanuvchi ballari: faqat yopilgan kunlar hisobga olinadi.
function score(u, upto) {
  let pts = 0, solved = 0, gold = 0, streak = 0, best = 0;
  for (let d = 1; d <= upto; d++) {
    const r = u.ans && u.ans[d];
    if (r && r.ok) {
      solved++; streak++; best = Math.max(best, streak);
      pts += BASE + (r.gold ? GOLD_BONUS : 0);
      if (r.gold) gold++;
      if (streak % 5 === 0) pts += STREAK_BONUS;
    } else streak = 0;
  }
  return { pts, solved, gold, streak, best };
}

// ---------- Ommaviy so'rovlar ----------

export async function register(body) {
  const cfg = await getCfg();
  if (cfg.final) fail(403, 'final');
  const name = cleanName(body.name);
  const cls = String(body.cls || '');
  const wish = String(body.wish || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  if (!CLASSES.includes(cls)) fail(400, 'cls');
  if (!validName(name)) fail(400, 'name');
  if (isBad(name)) fail(400, 'badname');
  if (wish && isBad(wish)) fail(400, 'badwish');
  if (wish.length < 3) fail(400, 'wish');
  const members = await db.smembers('cls:' + cls);
  if (members.length >= cfg.classes[cls].size) fail(409, 'full');
  const key = `nm:${cls}:${canon(name)}`;
  const id = 'u' + rid(10);
  if (!(await db.set(key, id, { nx: true }))) fail(409, 'exists');
  const tok = rid(24);
  let code = newCode();
  while (!(await db.set('code:' + code, id, { nx: true }))) code = newCode();
  const u = { id, th: hash(tok), code, name, cls, wish, hidden: false, created: Date.now(), ans: {} };
  await db.set('u:' + id, u);
  await db.sadd('users', id);
  await db.sadd('cls:' + cls, id);
  bust();
  return { id, tok, code, cls, name };
}

export async function login(body) {
  const code = String(body.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length !== 6) fail(400, 'code');
  const id = await db.get('code:' + code);
  const u = id && (await db.get('u:' + id));
  if (!u) fail(404, 'code');
  const tok = rid(24);
  u.th = hash(tok);
  await db.set('u:' + u.id, u);
  return { id: u.id, tok, code: u.code, cls: u.cls, name: u.name };
}

export async function state(q) {
  const cfg = await getCfg();
  const ck = clock(cfg);
  const upto = closedDays(cfg, ck);
  const users = await cachedUsers();
  const counts = cache.counts.slice(0, DAYS);
  const answered = ck.day >= 1 && ck.day <= DAYS ? Number(cache.counts[DAYS + ck.day - 1]) || 0 : 0;
  const stars = counts.map((c, i) => {
    const d = i + 1, n = Number(c) || 0;
    return { d, lit: d <= upto && n >= cfg.threshold, done: d <= upto, today: d === ck.day && !cfg.final };
  });
  const orn = users.map((u) => {
    const s = score(u, upto);
    return { n: u.name, c: u.cls, w: u.hidden ? '' : u.wish, p: s.pts, s: s.solved, g: s.gold, k: s.best };
  });
  const byCls = Object.fromEntries(CLASSES.map((c) => [c, { c, pts: 0, n: 0 }]));
  orn.forEach((o) => { byCls[o.c].pts += o.p; byCls[o.c].n++; });
  const classes = CLASSES.map((c) => ({
    c, t: cfg.classes[c].teacher, size: cfg.classes[c].size, n: byCls[c].n,
    avg: Math.round((byCls[c].pts / cfg.classes[c].size) * 10) / 10,
  })).sort((a, b) => b.avg - a.avg || a.c.localeCompare(b.c));
  const top = orn.map((o) => ({ n: o.n, c: o.c, p: o.p, s: o.s })).sort((a, b) => b.p - a.p || b.s - a.s).slice(0, 10);

  let me = null;
  if (q.id && q.tok) {
    try {
      const u = await auth(q);
      const s = score(u, upto);
      const all = orn.map((o) => o.p).sort((a, b) => b - a);
      me = { name: u.name, cls: u.cls, code: u.code, wish: u.wish, hidden: u.hidden, ...s, place: all.indexOf(s.pts) + 1, total: users.length };
    } catch { me = null; }
  }
  return {
    now: Date.now(), day: ck.day, days: DAYS, test: !!ck.test, opensAt: ck.opensAt, closesAt: ck.closesAt,
    final: !!cfg.final, paused: !!cfg.paused, threshold: cfg.threshold, answeredToday: answered, upto,
    stars, orn, classes, top, me, look: cfg.look,
    full: Object.fromEntries(CLASSES.map((c) => [c, byCls[c].n >= cfg.classes[c].size])),
  };
}

export async function puzzle(q) {
  const u = await auth(q);
  const cfg = await getCfg();
  const ck = clock(cfg);
  const L = lang(u.cls), gr = grade(u.cls);
  const out = { day: ck.day, days: DAYS, final: cfg.final, paused: cfg.paused, opensAt: ck.opensAt, closesAt: ck.closesAt, lang: L, today: null, prev: null };
  if (ck.day >= 1 && ck.day <= DAYS && !cfg.final) {
    const p = await puzzleFor(ck.day, gr);
    const mine = u.ans[ck.day];
    const opened = Number(await db.get(`op:${ck.day}:${u.id}`)) || 0;
    const tm = timerMs(cfg);
    const deadline = opened && tm ? opened + tm : null;
    const windowOpen = Date.now() < ck.answerUntil;
    const showQ = !!mine || (!!opened && (!deadline || Date.now() < deadline + 2000));
    out.today = {
      day: ck.day, cat: p.cat[L], hint: p.hint[L], q: showQ ? p.q[L] : null,
      answered: !!mine, my: mine ? mine.v : null, late: !!(mine && mine.late),
      opened: !!opened, deadline, timerMin: tm / 60000, windowOpen, answerUntil: ck.answerUntil,
      expired: !mine && !!deadline && Date.now() > deadline + 2000,
    };
  }
  const pd = cfg.final ? DAYS : ck.day - 1;
  if (pd >= 1) {
    const p = await puzzleFor(Math.min(pd, DAYS), gr);
    const ids = await db.smembers('cls:' + u.cls);
    const mates = (await db.mget(...ids.map((i) => 'u:' + i))).filter(Boolean);
    const solvedIn = mates.filter((m) => m.ans[pd] && m.ans[pd].ok).length;
    const mine = u.ans[pd];
    out.prev = { day: pd, cat: p.cat[L], q: p.q[L], ans: p.show[L], my: mine ? mine.v : null, ok: mine ? mine.ok : null, gold: mine ? !!mine.gold : false, late: !!(mine && mine.late), solvedIn, cls: u.cls };
  }
  out.history = Array.from({ length: Math.min(DAYS, cfg.final ? DAYS : ck.day - 1) }, (_, i) => {
    const r = u.ans[i + 1];
    return { d: i + 1, ok: r ? r.ok : null, gold: r ? !!r.gold : false };
  });
  return out;
}

export async function openPuzzle(body) {
  const u = await auth(body);
  const cfg = await getCfg();
  if (cfg.final) fail(403, 'final');
  if (cfg.paused) fail(403, 'paused');
  const ck = clock(cfg);
  if (ck.day < 1 || ck.day > DAYS || Date.now() >= ck.answerUntil) fail(403, 'closed');
  if (u.ans[ck.day]) fail(409, 'already');
  await db.set(`op:${ck.day}:${u.id}`, Date.now(), { nx: true });
  return { ok: true };
}

export async function answer(body) {
  const u = await auth(body);
  const cfg = await getCfg();
  if (cfg.final) fail(403, 'final');
  if (cfg.paused) fail(403, 'paused');
  const ck = clock(cfg);
  if (ck.day < 1 || ck.day > DAYS) fail(403, 'closed');
  const now = Date.now();
  if (now >= ck.answerUntil + 15000) fail(403, 'closed');
  const v = String(body.answer || '').trim().slice(0, 60);
  if (!v) fail(400, 'empty');
  if (u.ans[ck.day]) fail(409, 'already');
  const opened = Number(await db.get(`op:${ck.day}:${u.id}`)) || 0;
  const tm = timerMs(cfg);
  if (tm && !opened) fail(403, 'notopen');
  const late = !!(tm && now > opened + tm + 10000); // 10 soniya internet kechikishi uchun
  const lock = await db.set(`lk:${ck.day}:${u.id}`, 1, { nx: true });
  if (!lock) fail(409, 'already');
  const p = await puzzleFor(ck.day, grade(u.cls));
  const ok = !late && isCorrect(v, p.a);
  let gold = false;
  if (ok) {
    const rank = await db.incr('ok:' + ck.day);
    gold = rank <= cfg.goldTop;
  }
  await db.incr('an:' + ck.day);
  u.ans[ck.day] = { v, ok, gold, late, t: now, sec: opened ? Math.round((now - opened) / 1000) : null };
  await db.set('u:' + u.id, u);
  bust();
  if (late) fail(408, 'late');
  return { saved: true, day: ck.day };
}

export async function logo(slot) {
  return db.get('logo:' + (slot === 'cert' ? 'cert' : 'site'));
}

// ---------- Admin ----------

async function adminGuard(body, ip) {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) fail(500, 'nopass');
  const k = 'af:' + (ip || 'x');
  const fails = Number(await db.get(k)) || 0;
  if (fails >= 10) fail(429, 'locked');
  const a = Buffer.from(hash(body.pass || '')), b = Buffer.from(hash(pass));
  if (!crypto.timingSafeEqual(a, b)) {
    await db.incrWithTtl(k, 900);
    fail(401, 'pass');
  }
}

export async function admin(body, ip) {
  await adminGuard(body, ip);
  bust();
  const cfg = await getCfg();
  const act = body.action;
  if (act === 'overview') {
    const ck = clock(cfg);
    const upto = closedDays(cfg, ck);
    const users = await allUsers();
    const counts = await db.mget(...Array.from({ length: DAYS }, (_, i) => 'ok:' + (i + 1)));
    const an = await db.mget(...Array.from({ length: DAYS }, (_, i) => 'an:' + (i + 1)));
    const pz = [];
    for (let d = 1; d <= DAYS; d++) {
      const row = { d, cat: PUZZLES[d - 1].cat, g: {} };
      for (const gr of [7, 8, 9, 10, 11]) row.g[gr] = { ...(await puzzleFor(d, gr)), edited: !!(await db.get(`pz:${d}:${gr}`)) };
      pz.push(row);
    }
    return {
      cfg, clock: ck, upto, db: db.kind,
      days: Array.from({ length: DAYS }, (_, i) => ({ d: i + 1, ok: Number(counts[i]) || 0, answered: Number(an[i]) || 0 })),
      users: users.map((u) => ({ id: u.id, name: u.name, cls: u.cls, wish: u.wish, hidden: u.hidden, code: u.code, created: u.created, ans: u.ans, ...score(u, upto) })),
      puzzles: pz,
    };
  }
  if (act === 'setUser') {
    const u = await db.get('u:' + body.id);
    if (!u) fail(404, 'user');
    if (typeof body.hidden === 'boolean') u.hidden = body.hidden;
    if (typeof body.wish === 'string') u.wish = body.wish.trim().slice(0, 80);
    if (typeof body.name === 'string' && validName(cleanName(body.name))) {
      await db.del(`nm:${u.cls}:${canon(u.name)}`);
      u.name = cleanName(body.name);
      await db.set(`nm:${u.cls}:${canon(u.name)}`, u.id);
    }
    if (body.ansDay && u.ans[body.ansDay]) u.ans[body.ansDay].ok = !!body.ansOk;
    await db.set('u:' + u.id, u);
    return { ok: true };
  }
  if (act === 'deleteUser') {
    const u = await db.get('u:' + body.id);
    if (!u) fail(404, 'user');
    await db.del('u:' + u.id, 'code:' + u.code, `nm:${u.cls}:${canon(u.name)}`);
    await db.srem('users', u.id);
    await db.srem('cls:' + u.cls, u.id);
    return { ok: true };
  }
  if (act === 'setCfg') {
    const c = (await db.get('cfg')) || {};
    const p = body.cfg || {};
    for (const k of ['threshold', 'goldTop']) if (p[k] != null) c[k] = Math.max(1, Math.min(1000, Number(p[k]) || 1));
    if (p.closeHour != null) c.closeHour = Math.max(9, Math.min(32, Number(p.closeHour) || 22));
    if (p.timerMin != null) c.timerMin = Math.max(0, Math.min(60, Number(p.timerMin) || 0));
    for (const k of ['final', 'paused']) if (p[k] != null) c[k] = !!p[k];
    if ('testDay' in p) c.testDay = p.testDay ? Math.max(1, Math.min(DAYS, Number(p.testDay))) : null;
    if (p.classes) {
      c.classes = c.classes || {};
      for (const k of CLASSES) if (p.classes[k]) {
        c.classes[k] = {
          size: Math.max(1, Math.min(60, Number(p.classes[k].size) || cfg.classes[k].size)),
          teacher: String(p.classes[k].teacher ?? cfg.classes[k].teacher).slice(0, 80),
        };
      }
    }
    if (p.look) {
      const L = p.look, cur = c.look || {};
      const hex = (v, d) => (/^#[0-9a-fA-F]{6}$/.test(v || '') ? v : d);
      c.look = {
        ...cur,
        gold: hex(L.gold, cur.gold), teal: hex(L.teal, cur.teal), bg: hex(L.bg, cur.bg),
        title: L.title ? { uz: String(L.title.uz || '').slice(0, 60), ru: String(L.title.ru || '').slice(0, 60) } : cur.title,
        sub: L.sub ? { uz: String(L.sub.uz || '').slice(0, 100), ru: String(L.sub.ru || '').slice(0, 100) } : cur.sub,
        notice: L.notice ? { uz: String(L.notice.uz || '').slice(0, 240), ru: String(L.notice.ru || '').slice(0, 240) } : cur.notice,
        logoSite: cur.logoSite || false, logoCert: cur.logoCert || false,
      };
    }
    await db.set('cfg', c);
    return { ok: true };
  }
  if (act === 'setLogo') {
    const slot = body.slot === 'cert' ? 'cert' : 'site';
    const field = slot === 'cert' ? 'logoCert' : 'logoSite';
    const c = (await db.get('cfg')) || {};
    c.look = c.look || {};
    if (!body.logo) { await db.del('logo:' + slot); c.look[field] = false; }
    else {
      const s = String(body.logo);
      if (!/^data:image\/(png|jpeg|webp|svg\+xml);base64,/.test(s) || s.length > 400000) fail(400, 'logo');
      await db.set('logo:' + slot, s);
      c.look[field] = Date.now();
    }
    await db.set('cfg', c);
    return { ok: true };
  }
  if (act === 'setPuzzle') {
    const d = Number(body.day), gr = Number(body.grade);
    if (!(d >= 1 && d <= DAYS) || ![7, 8, 9, 10, 11].includes(gr)) fail(400, 'pz');
    if (body.reset) { await db.del(`pz:${d}:${gr}`); return { ok: true }; }
    const p = body.p || {};
    const s = (x, n) => String(x || '').slice(0, n);
    const o = {
      q: { uz: s(p.q && p.q.uz, 600), ru: s(p.q && p.q.ru, 600) },
      hint: { uz: s(p.hint && p.hint.uz, 60), ru: s(p.hint && p.hint.ru, 60) },
      show: { uz: s(p.show && p.show.uz, 80), ru: s(p.show && p.show.ru, 80) },
      a: (Array.isArray(p.a) ? p.a : []).map((x) => s(x, 60).trim()).filter(Boolean).slice(0, 30),
    };
    if (!o.q.uz || !o.q.ru || !o.a.length) fail(400, 'pz');
    await db.set(`pz:${d}:${gr}`, o);
    return { ok: true };
  }
  if (act === 'regrade') {
    // Jumboq javoblari tuzatilgandan keyin shu kunni qayta tekshirish
    const d = Number(body.day);
    if (!(d >= 1 && d <= DAYS)) fail(400, 'day');
    const users = await allUsers();
    const ok = [];
    for (const u of users) {
      const r = u.ans[d];
      if (!r) continue;
      const p = await puzzleFor(d, grade(u.cls));
      r.ok = isCorrect(r.v, p.a);
      if (r.ok) ok.push(u);
    }
    ok.sort((a, b) => a.ans[d].t - b.ans[d].t).forEach((u, i) => { u.ans[d].gold = i < cfg.goldTop; });
    users.forEach((u) => { if (u.ans[d] && !u.ans[d].ok) u.ans[d].gold = false; });
    for (const u of users) if (u.ans[d]) await db.set('u:' + u.id, u);
    await db.set('ok:' + d, ok.length);
    return { ok: true, correct: ok.length };
  }
  if (act === 'reset') {
    if (body.confirm !== 'TOZALASH') fail(400, 'confirm');
    const keys = [];
    for (const p of ['u:', 'nm:', 'code:', 'ok:', 'an:', 'lk:', 'op:', 'cls:']) keys.push(...(await db.keys(p)));
    keys.push('users');
    for (let i = 0; i < keys.length; i += 200) await db.del(...keys.slice(i, i + 200));
    const c = (await db.get('cfg')) || {};
    c.final = false; c.testDay = null; c.paused = false;
    await db.set('cfg', c);
    return { ok: true, removed: keys.length };
  }
  fail(400, 'action');
}
