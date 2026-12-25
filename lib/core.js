// Loyiha mantig'i: kunlar, ro'yxatdan o'tish, javoblar, archa, reyting, admin.
import crypto from 'node:crypto';
import { db } from './db.js';
import { PUZZLES, DAYS } from '../data/puzzles.js';
import ROSTER from '../data/roster.js';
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
  live: {
    at: Date.UTC(2026, 11, 25, 9, 0, 0), // 25-dekabr 14:00 Toshkent
    dur: 10, late: 15, finalists: {}, published: false,
    qs: [
      { q: { uz: "Mirzo Uluğbek rasadxonasidagi asosiy ulkan asbob qanday ataladi?", ru: 'Как называется главный огромный инструмент обсерватории Улугбека?' }, a: ['sekstant', 'sextant', 'fahriy sekstant', 'faxriy sekstant'], show: { uz: 'Sekstant', ru: 'Секстант' } },
      { q: { uz: '1 + 2 + 3 + … + 100 = ?', ru: '1 + 2 + 3 + … + 100 = ?' }, a: ['5050'], show: { uz: '5050', ru: '5050' } },
      { q: { uz: 'Quyoş nuri Yerga taxminan neça daqiqada yetib keladi? (butun son)', ru: 'Примерно за сколько минут свет Солнца доходит до Земли? (целое число)' }, a: ['8'], show: { uz: '8', ru: '8' } },
      { q: { uz: 'Quyoş tizimidagi eng issiq sayyora qaysi?', ru: 'Какая планета Солнечной системы самая горячая?' }, a: ['venera', 'venus', 'zuhro', 'zuhra'], show: { uz: 'Venera', ru: 'Венера' } },
      { q: { uz: 'Ketma-ketlikni davom ettiring: 2, 3, 5, 7, 11, 13, …', ru: 'Продолжите последовательность: 2, 3, 5, 7, 11, 13, …' }, a: ['17'], show: { uz: '17', ru: '17' } },
    ],
  },
  cert: { on: false, role: 'Direktor örinbosari', director: 'N. Baxramova', date: '25-dekabr 2026-yil', sign: false },
  look: {
    gold: '#f0c35a', teal: '#2bb3c0', bg: '#0a1633',
    title: { uz: 'Mirzo Uluğbek arçasi', ru: 'Ёлка Мирзо Улугбека' },
    sub: { uz: 'Mirzo Uluğbek nomidagi ixtisoslaştirilgan maktab', ru: 'Специализированная школа имени Мирзо Улугбека' },
    notice: { uz: '', ru: '' },
    contact: { uz: "Adminga Telegram'da yozing: @AkbarYorbozorov", ru: 'Напишите администратору в Telegram: @AkbarYorbozorov' },
    logoSite: false, logoCert: false,
  },
};

const lang = (cls) => (cls.endsWith('-B') ? 'ru' : 'uz');
const grade = (cls) => Number(cls.split('-')[0]);
const hash = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const rid = (n) => crypto.randomBytes(n).toString('base64url').replace(/[-_]/g, 'x').slice(0, n);
const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from(crypto.randomBytes(6), (b) => CODE_ABC[b % CODE_ABC.length]).join('');

// ---------- Ro'yxat va PIN ----------
export const shortName = (full) => {
  const w = String(full).trim().split(/\s+/);
  return w.length > 1 ? `${w[1]} ${w[0][0]}.` : w[0];
};
const pickName = (full) => String(full).trim().split(/\s+/).slice(0, 2).join(' ');
async function getRoster() {
  const o = (await db.get('roster')) || {};
  return Object.fromEntries(CLASSES.map((c) => [c, Array.isArray(o[c]) ? o[c] : (ROSTER[c] || [])]));
}
const newPin = () => String(crypto.randomInt(0, 10000)).padStart(4, '0');
async function getPins(roster) {
  const pins = (await db.get('pins')) || {};
  let changed = false;
  for (const c of CLASSES) {
    pins[c] = pins[c] || {};
    for (const n of roster[c]) if (!pins[c][n]) { pins[c][n] = newPin(); changed = true; }
  }
  if (changed) await db.set('pins', pins);
  return pins;
}

export class HttpError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
const fail = (status, code) => { throw new HttpError(status, code); };

export async function getCfg() {
  const c = (await db.get('cfg')) || {};
  const d = DEFAULT_CFG;
  const classes = {};
  for (const k of CLASSES) classes[k] = { ...d.classes[k], ...((c.classes || {})[k] || {}) };
  const lk = c.look || {};
  return {
    ...d, ...c, classes, live: { ...d.live, ...(c.live || {}) }, cert: { ...d.cert, ...(c.cert || {}) },
    look: { ...d.look, ...lk, title: { ...d.look.title, ...(lk.title || {}) }, sub: { ...d.look.sub, ...(lk.sub || {}) }, notice: { ...d.look.notice, ...(lk.notice || {}) }, contact: { ...d.look.contact, ...(lk.contact || {}) } },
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

// Variant: o'quvchiga doimiy, lekin boshqalarnikidan farqli (admin tahrirlagan jumboqda variant yo'q)
const variantIdx = (uid, day, n) => (n > 1 && uid ? parseInt(hash(uid + ':' + day).slice(0, 8), 16) % n : 0);
async function puzzleFor(day, gr, uid) {
  const base = PUZZLES[day - 1];
  const p = base.g[gr];
  const o = await db.get(`pz:${day}:${gr}`);
  if (!o) {
    const vi = variantIdx(uid, day, p.variants.length);
    const v = p.variants[vi];
    return { cat: base.cat, q: v.q, hint: v.hint, show: v.show, a: v.a, vi, nv: p.variants.length };
  }
  return {
    cat: base.cat, vi: 0, nv: 1,
    q: { ...p.q, ...(o.q || {}) }, hint: { ...p.hint, ...(o.hint || {}) },
    show: { ...p.show, ...(o.show || {}) }, a: o.a && o.a.length ? o.a : p.a,
  };
}

async function auth(body) {
  const id = String(body.id || ''), tok = String(body.tok || '');
  if (!/^u[A-Za-z0-9]{10}$/.test(id) || !tok) fail(401, 'auth');
  const u = await db.get('u:' + id);
  if (!u || !(u.ths || [u.th]).includes(hash(tok))) fail(401, 'auth');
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

// Ro'yxatdan o'tish va kirish bitta: sinf + ism (ro'yxatdan) + PIN. Birinchi marta — tilak ham.
export async function register(body, ip) {
  const cfg = await getCfg();
  const cls = String(body.cls || '');
  if (!CLASSES.includes(cls)) fail(400, 'cls');
  const roster = await getRoster();
  const full = String(body.full || '');
  if (!roster[cls].includes(full)) fail(400, 'name');
  const fk = `pf:${cls}:${hash(full).slice(0, 12)}`;
  const ik = 'pfi:' + (ip || 'x');
  if ((Number(await db.get(fk)) || 0) >= 5 || (Number(await db.get(ik)) || 0) >= 40) fail(429, 'pinlock');
  const pins = await getPins(roster);
  if (String(body.pin || '').trim() !== pins[cls][full]) {
    await db.incrWithTtl(fk, 900); await db.incrWithTtl(ik, 900);
    fail(401, 'pin');
  }
  const key = `nm:${cls}:${canon(full)}`;
  const existing = await db.get(key);
  const tok = rid(24);
  if (existing) {
    const u = await db.get('u:' + existing);
    if (u) {
      u.ths = [...(u.ths || [u.th]), hash(tok)].filter(Boolean).slice(-5); // 5 tagacha qurilma
      await db.set('u:' + u.id, u);
      return { id: u.id, tok, cls: u.cls, name: u.name, back: true };
    }
  }
  if (cfg.final) fail(403, 'final');
  const wish = String(body.wish || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  if (wish.length < 3) fail(400, 'wish');
  if (isBad(wish)) fail(400, 'badwish');
  const arcKey = `arc:${cls}:${canon(full)}`;
  const old = await db.get(arcKey);
  const id = old ? old.id : 'u' + rid(10);
  if (!(await db.set(key, id, { nx: true }))) fail(409, 'exists');
  const u = old
    ? { ...old, ths: [hash(tok)], wish, hidden: false }
    : { id, ths: [hash(tok)], name: shortName(full), full, cls, wish, hidden: false, created: Date.now(), ans: {} };
  if (old) await db.del(arcKey);
  await db.set('u:' + id, u);
  await db.sadd('users', id);
  await db.sadd('cls:' + cls, id);
  bust();
  return { id, tok, cls, name: u.name, back: !!old };
}

// Sinf ro'yxati: tanlash uchun "Familiya Ism" va kim allaqachon qo'shilgani
export async function rosterPublic(q) {
  const cls = String(q.cls || '');
  if (!CLASSES.includes(cls)) fail(400, 'cls');
  const roster = await getRoster();
  const keys = roster[cls].map((n) => `nm:${cls}:${canon(n)}`);
  const taken = keys.length ? await db.mget(...keys) : [];
  return { cls, list: roster[cls].map((n, i) => ({ full: n, label: pickName(n), joined: !!taken[i] })) };
}

export async function state(q) {
  const cfg = await getCfg();
  const ck = clock(cfg);
  const upto = closedDays(cfg, ck);
  const users = await cachedUsers();
  const roster = await getRoster();
  const counts = cache.counts.slice(0, DAYS);
  const answered = ck.day >= 1 && ck.day <= DAYS ? Number(cache.counts[DAYS + ck.day - 1]) || 0 : 0;
  const stars = counts.map((c, i) => {
    const d = i + 1, n = Number(c) || 0;
    return { d, lit: d <= upto && n >= cfg.threshold, done: d <= upto, today: d === ck.day && !cfg.final };
  });
  const orn = users.map((u) => {
    const s = score(u, upto);
    return { n: u.name, c: u.cls, w: u.hidden ? '' : u.wish, t: u.created || 0, p: s.pts, s: s.solved, g: s.gold, k: s.best };
  });
  // Har sinf yetakchisi (archa tepasidagi «Yulduz zonasi»): eng ko'p ball, teng bo'lsa shu ballga birinchi yetgan
  const reach = (u) => { let t = 0; for (let d = 1; d <= upto; d++) { const r = u.ans[d]; if (r && r.ok && r.t > t) t = r.t; } return t; };
  const lead = {};
  users.forEach((u, i) => {
    if (u.hidden || !u.wish || !orn[i].p) return;
    const cur = lead[u.cls], rt = reach(u);
    if (!cur || orn[i].p > cur.p || (orn[i].p === cur.p && rt < cur.rt)) lead[u.cls] = { i, p: orn[i].p, rt };
  });
  Object.values(lead).sort((a, b) => b.p - a.p || a.rt - b.rt).forEach((l, k) => { orn[l.i].L = k + 1; });
  const byCls = Object.fromEntries(CLASSES.map((c) => [c, { c, pts: 0, n: 0 }]));
  orn.forEach((o) => { byCls[o.c].pts += o.p; byCls[o.c].n++; });
  const classes = CLASSES.map((c) => ({
    c, t: cfg.classes[c].teacher, size: roster[c].length, n: byCls[c].n,
    avg: Math.round((byCls[c].pts / Math.max(1, roster[c].length)) * 10) / 10,
  })).sort((a, b) => b.avg - a.avg || a.c.localeCompare(b.c));
  const top = orn.map((o) => ({ n: o.n, c: o.c, p: o.p, s: o.s })).sort((a, b) => b.p - a.p || b.s - a.s).slice(0, 10);
  // Har bir yopilgan kun uchun: birinchi to'g'ri javob bergan 10 nafar (faqat natija ochilgandan keyin)
  const fast = {};
  for (let d = 1; d <= Math.min(upto, DAYS); d++) {
    fast[d] = users.filter((u) => u.ans[d] && u.ans[d].ok && !u.ans[d].late)
      .sort((a, b) => a.ans[d].t - b.ans[d].t).slice(0, 10)
      .map((u) => ({ n: u.name, c: u.cls, t: u.ans[d].t }));
  }

  const liveEnd = liveClose(cfg);
  let liveOut = { at: cfg.live.at, end: liveEnd, published: !!cfg.live.published };
  if (cfg.live.published) liveOut.results = (await liveResults(cfg, users)).rows.filter((r) => r.done).map((r) => ({ n: r.n, c: r.c, correct: r.correct }));
  let me = null;
  if (q.id && q.tok) {
    try {
      const u = await auth(q);
      const s = score(u, upto);
      const all = orn.map((o) => o.p).sort((a, b) => b - a);
      const finsMe = await finalistIds(cfg, users, upto);
      me = { finalist: Object.values(finsMe).includes(u.id), name: u.name, cls: u.cls, wish: u.wish, hidden: u.hidden, ...s, place: all.indexOf(s.pts) + 1, total: users.length };
    } catch { me = null; }
  }
  return {
    now: Date.now(), day: ck.day, days: DAYS, test: !!ck.test, opensAt: ck.opensAt, closesAt: ck.closesAt,
    final: !!cfg.final, cert: !!cfg.cert.on, paused: !!cfg.paused, threshold: cfg.threshold, answeredToday: answered, upto,
    stars, orn, classes, top, fast, me, look: cfg.look, live: liveOut,
  };
}

export async function puzzle(q) {
  const u = await auth(q);
  const cfg = await getCfg();
  const ck = clock(cfg);
  const L = lang(u.cls), gr = grade(u.cls);
  const out = { day: ck.day, days: DAYS, final: cfg.final, paused: cfg.paused, opensAt: ck.opensAt, closesAt: ck.closesAt, lang: L, today: null, prev: null };
  if (ck.day >= 1 && ck.day <= DAYS && !cfg.final) {
    const p = await puzzleFor(ck.day, gr, u.id);
    const mine = u.ans[ck.day];
    const opened = Number(await db.get(`op:${ck.day}:${u.id}`)) || 0;
    const tm = timerMs(cfg);
    const deadline = opened && tm ? opened + tm : null;
    const windowOpen = Date.now() < ck.answerUntil;
    // Savol faqat ochilgandan javob berilguncha (va vaqt tugaguncha) ko'rinadi
    const showQ = !mine && !!opened && (!deadline || Date.now() < deadline + 2000);
    out.today = {
      day: ck.day, cat: p.cat[L], hint: p.hint[L], q: showQ ? p.q[L] : null,
      answered: !!mine, my: mine ? mine.v : null, late: !!(mine && mine.late),
      opened: !!opened, deadline, timerMin: tm / 60000, windowOpen, answerUntil: ck.answerUntil,
      expired: !mine && !!deadline && Date.now() > deadline + 2000,
    };
  }
  const pd = cfg.final ? DAYS : ck.day - 1;
  if (pd >= 1) {
    const p = await puzzleFor(Math.min(pd, DAYS), gr, u.id);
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
  const p = await puzzleFor(ck.day, grade(u.cls), u.id);
  const ok = !late && isCorrect(v, p.a);
  let gold = false;
  if (ok) {
    const rank = await db.incr('ok:' + ck.day);
    gold = rank <= cfg.goldTop;
  }
  await db.incr('an:' + ck.day);
  u.ans[ck.day] = { v, ok, gold, late, t: now, vi: p.vi, sec: opened ? Math.round((now - opened) / 1000) : null };
  await db.set('u:' + u.id, u);
  bust();
  if (late) fail(408, 'late');
  return { saved: true, day: ck.day };
}

// ---------- Kunlik faollik (admin va sinf rahbari uchun) ----------
async function teacherLinks() {
  const c = (await db.get('cfg')) || {};
  const tl = c.tlinks || {};
  let changed = false;
  for (const k of CLASSES) if (!tl[k]) { tl[k] = rid(16); changed = true; }
  if (changed) { c.tlinks = tl; await db.set('cfg', c); }
  return tl;
}
// Sinflar bo'yicha kunlik holat: javob berdi / ochdi / ochmadi / qo'shilmagan. To'g'ri-noto'g'riligi ko'rsatilmaydi.
async function dayStatus(cfg, day, onlyCls) {
  const roster = await getRoster();
  const users = await allUsers();
  const byKey = new Map(users.map((u) => [u.cls + '|' + canon(u.full || u.name), u]));
  const ops = users.length ? await db.mget(...users.map((u) => `op:${day}:${u.id}`)) : [];
  const opened = new Map(users.map((u, i) => [u.id, Number(ops[i]) || 0]));
  const tm = timerMs(cfg);
  const now = Date.now();
  const out = [];
  for (const cls of CLASSES) {
    if (onlyCls && cls !== onlyCls) continue;
    const rows = roster[cls].map((full) => {
      const u = byKey.get(cls + '|' + canon(full));
      if (!u) return { full, st: 'none' };
      const a = u.ans && u.ans[day];
      if (a) return { full, st: a.late ? 'late' : 'done', at: a.t };
      const op = opened.get(u.id);
      if (op) return { full, st: tm && now > op + tm + 2000 ? 'expired' : 'open', at: op };
      return { full, st: 'wait' };
    });
    const done = rows.filter((r) => r.st === 'done' || r.st === 'late').length;
    out.push({ cls, teacher: cfg.classes[cls].teacher, total: rows.length, done, joined: rows.filter((r) => r.st !== 'none').length, rows });
  }
  return out;
}
export async function sinfStatus(q) {
  const k = String(q.k || '');
  if (k.length < 12) fail(404, 'link');
  const cfg = await getCfg();
  const tl = await teacherLinks();
  const cls = CLASSES.find((c) => tl[c] === k);
  if (!cls) fail(404, 'link');
  const ck = clock(cfg);
  const cur = Math.min(DAYS, Math.max(1, ck.day));
  const day = Math.max(1, Math.min(cur, Number(q.d) || cur));
  const [st] = await dayStatus(cfg, day, cls);
  return { ...st, day, cur, started: ck.day >= 1, answerUntil: day === ck.day ? ck.answerUntil : null, now: Date.now(), site: '' };
}

// ---------- Jonli final ----------
// Har finalchi o'zi «Boshlash»ni bosadi: vaqti shu paytdan `dur` daqiqa. Boshlash `late` daqiqa davomida mumkin.
const startKey = (cfg, id) => `ls:${cfg.live.at}:${id}`;
const lateEnd = (cfg) => cfg.live.at + cfg.live.late * 60000;
const liveClose = (cfg) => lateEnd(cfg) + cfg.live.dur * 60000;
async function finalistIds(cfg, users, upto) {
  const out = {};
  for (const c of CLASSES) {
    if (cfg.live.finalists[c]) { out[c] = cfg.live.finalists[c]; continue; }
    const list = users.filter((u) => u.cls === c).map((u) => ({ u, s: score(u, upto) })).sort((a, b) => b.s.pts - a.s.pts || b.s.solved - a.s.solved);
    if (list.length && list[0].s.pts > 0 && !(list[1] && list[1].s.pts === list[0].s.pts && list[1].s.solved === list[0].s.solved)) out[c] = list[0].u.id;
  }
  return out;
}
async function liveResults(cfg, users) {
  const fins = await finalistIds(cfg, users, closedDays(cfg, clock(cfg)));
  const ids = Object.values(fins);
  const subs = ids.length ? await db.mget(...ids.map((i) => 'lv:' + i)) : [];
  const starts = ids.length ? await db.mget(...ids.map((i) => startKey(cfg, i))) : [];
  const now = Date.now();
  const ties = cfg.live.ties || [];
  const tkeys = ties.flatMap((r) => r.ids.map((id) => `tb:${r.at}:${id}`));
  const tvals = tkeys.length ? await db.mget(...tkeys) : [];
  const tsub = Object.fromEntries(tkeys.map((k, i) => [k, tvals[i]]));
  const rows = ids.map((id, i) => {
    const u = users.find((x) => x.id === id); const sub = subs[i];
    let correct = 0;
    if (sub) cfg.live.qs.forEach((q, k) => { if (isCorrect((sub.ans || [])[k] || '', q.a)) correct++; });
    return u && { id, n: u.name, full: u.full || u.name, c: u.cls, correct, sec: sub ? Math.round((sub.t - (sub.s || cfg.live.at)) / 1000) : null, done: !!sub,
      start: Number(starts[i]) || null, over: !!sub || (starts[i] ? now > Number(starts[i]) + cfg.live.dur * 60000 + 20000 : now > lateEnd(cfg)),
      tb: ties.map((r) => { const s = tsub[`tb:${r.at}:${id}`]; return { in: r.ids.includes(id), v: s ? s.v : null, ok: !!s && isCorrect(s.v, r.a), ms: s ? s.t - r.at : null }; }) };
  }).filter(Boolean);
  rows.sort((a, b) => b.correct - a.correct || tieCmp(a, b) || (a.sec ?? 1e9) - (b.sec ?? 1e9));
  // 1–3-o'rinlarga ta'sir qiladigan, hali ajralmagan tengliklar
  const tied = [];
  for (let i = 0; i < Math.min(3, rows.length);) {
    let j = i + 1;
    while (j < rows.length && rows[j].correct === rows[i].correct && !tieCmp(rows[i], rows[j])) j++;
    if (j - i > 1 && rows[i].correct > 0) tied.push(rows.slice(i, j).map((r) => r.id));
    i = j;
  }
  return { fins, rows, tied };
}
// Qo'shimcha savol: to'g'ri topgan yuqorida, ikkalasi topsa — birinchi topgani
function tieCmp(a, b) {
  for (let i = 0; i < a.tb.length; i++) {
    const x = a.tb[i], y = b.tb[i];
    if (!x.in || !y.in) continue;
    if (x.ok !== y.ok) return x.ok ? -1 : 1;
    if (x.ok && x.ms !== y.ms) return x.ms - y.ms;
  }
  return 0;
}
const lastTie = (cfg, id) => { const r = (cfg.live.ties || []).at(-1); return r && r.ids.includes(id) ? r : null; };
export async function live(q) {
  const u = await auth(q);
  const cfg = await getCfg();
  const L = lang(u.cls);
  const users = await cachedUsers();
  const fins = await finalistIds(cfg, users, closedDays(cfg, clock(cfg)));
  const isF = Object.values(fins).includes(u.id);
  const now = Date.now();
  const sub = isF ? await db.get('lv:' + u.id) : null;
  let start = isF ? Number(await db.get(startKey(cfg, u.id))) || null : null;
  const canStart = isF && !sub && !start && now >= cfg.live.at && now <= lateEnd(cfg);
  // Yangilanishdan oldin ochilgan sahifada «Boshlash» tugmasi yo'q: unda vaqt savol ko'ringanda boshlanadi
  if (canStart && !q.v) start = await beginLive(cfg, u.id, now);
  const end = start ? start + cfg.live.dur * 60000 : liveClose(cfg);
  const open = !!start && now < end;
  const r = isF ? lastTie(cfg, u.id) : null;
  let tie = null;
  if (r) {
    const done = !!(await db.get(`tb:${r.at}:${u.id}`));
    tie = { at: r.at, end: r.end, submitted: done, q: now >= r.at && now < r.end && !done ? r.q[L] || r.q.uz : null };
  }
  return {
    finalist: isF, at: cfg.live.at, end, start, canStart: canStart && !start, dur: cfg.live.dur, n: cfg.live.qs.length, lateEnd: lateEnd(cfg), now, submitted: !!sub, tie, published: !!cfg.live.published,
    qs: open && !sub ? cfg.live.qs.map((x) => x.q[L]) : null,
  };
}
async function beginLive(cfg, id, now) {
  const k = startKey(cfg, id);
  return (await db.set(k, now, { nx: true })) ? now : Number(await db.get(k));
}
export async function liveStart(body) {
  const u = await auth(body);
  const cfg = await getCfg();
  const fins = await finalistIds(cfg, await cachedUsers(), closedDays(cfg, clock(cfg)));
  if (!Object.values(fins).includes(u.id)) fail(403, 'notfinalist');
  const now = Date.now();
  if (now < cfg.live.at) fail(403, 'closed');
  if (await db.get('lv:' + u.id)) fail(409, 'already');
  if (now > lateEnd(cfg) && !(await db.get(startKey(cfg, u.id)))) fail(403, 'closed');
  return { ok: true, start: await beginLive(cfg, u.id, now) };
}
export async function liveSubmit(body) {
  const u = await auth(body);
  const cfg = await getCfg();
  const users = await cachedUsers();
  const fins = await finalistIds(cfg, users, closedDays(cfg, clock(cfg)));
  if (!Object.values(fins).includes(u.id)) fail(403, 'notfinalist');
  const now = Date.now();
  const s = Number(await db.get(startKey(cfg, u.id))) || 0;
  if (!s || now > s + cfg.live.dur * 60000 + 20000) fail(403, 'closed');
  const ans = (Array.isArray(body.answers) ? body.answers : []).slice(0, 10).map((x) => String(x || '').slice(0, 60));
  if (!(await db.set('lv:' + u.id, { ans, t: now, s }, { nx: true }))) fail(409, 'already');
  return { ok: true };
}

// ---------- Shaxsiy sertifikat ----------
// Tekshirish kodi: maxfiy id dan bir tomonlama hosil qilinadi, undan id ni tiklab bo'lmaydi
const certCode = (u) => hash('cert:' + u.id).slice(0, 12).toUpperCase();
const certName = (u) => (u.full || u.name).replace(/ O(['‘’ʻʼ]g['‘’ʻʼ]li)$/i, ' o$1').replace(/ qizi$/i, ' qizi');
async function certFor(cfg, users, u) {
  const upto = closedDays(cfg, clock(cfg));
  const s = score(u, upto);
  const { fins, rows } = await liveResults(cfg, users);
  const pos = cfg.live.published ? rows.filter((r) => r.done && r.correct).findIndex((r) => r.id === u.id) + 1 : 0;
  const place = pos <= 3 ? pos : 0;
  const kind = place ? 'win' : Object.values(fins).includes(u.id) ? 'fin' : 'part';
  return { name: certName(u), cls: u.cls, kind, place, pts: s.pts, solved: s.solved, code: certCode(u), date: cfg.cert.date, title: cfg.look.title, sub: cfg.look.sub };
}
// O'quvchining o'z sertifikati (imzo rasmi faqat shu yerda, kirgan o'quvchiga beriladi)
export async function cert(q) {
  const u = await auth(q);
  const cfg = await getCfg();
  if (!cfg.cert.on) fail(403, 'certoff');
  const c = await certFor(cfg, await cachedUsers(), u);
  return { ...c, role: cfg.cert.role, director: cfg.cert.director, sign: cfg.cert.sign ? await db.get('logo:sign') : null, logo: cfg.look.logoCert ? '/api?a=logo&s=cert&v=' + cfg.look.logoCert : '/logo.png' };
}
// QR-kod orqali tekshirish: hamma uchun ochiq, lekin kodni bilish kerak
export async function certCheck(q) {
  const cfg = await getCfg();
  if (!cfg.cert.on) fail(404, 'nocert');
  const k = String(q.k || '').toUpperCase();
  const users = await cachedUsers();
  const u = /^[0-9A-F]{12}$/.test(k) && users.find((x) => certCode(x) === k);
  if (!u) fail(404, 'nocert');
  return certFor(cfg, users, u);
}

export async function tieSubmit(body) {
  const u = await auth(body);
  const now = Date.now();
  const cfg = await getCfg();
  const r = lastTie(cfg, u.id);
  if (!r) fail(403, 'notfinalist');
  if (now < r.at || now > r.end + 3000) fail(403, 'closed');
  const v = String(body.answer || '').trim().slice(0, 60);
  if (!v) fail(400, 'empty');
  if (!(await db.set(`tb:${r.at}:${u.id}`, { v, t: now }, { nx: true }))) fail(409, 'already');
  return { ok: true };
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
      users: users.map((u) => ({ id: u.id, name: u.name, full: u.full || u.name, cls: u.cls, wish: u.wish, hidden: u.hidden, created: u.created, ans: u.ans, ...score(u, upto) })),
      roster: await getRoster(), pins: await getPins(await getRoster()), live: await liveResults(cfg, users),
      puzzles: pz,
    };
  }
  if (act === 'setUser') {
    const u = await db.get('u:' + body.id);
    if (!u) fail(404, 'user');
    if (typeof body.hidden === 'boolean') u.hidden = body.hidden;
    if (typeof body.wish === 'string') u.wish = body.wish.trim().slice(0, 80);
    if (body.ansDay && u.ans[body.ansDay]) {
      // Admin javobni bekor qiladi yoki qaytaradi
      const r = u.ans[body.ansDay];
      r.annul = !body.ansOk;
      if (r.annul) { r.ok = false; r.gold = false; }
      else { const p = await puzzleFor(Number(body.ansDay), grade(u.cls), u.id); r.ok = !r.late && isCorrect(r.v, p.a); }
    }
    await db.set('u:' + u.id, u);
    return { ok: true };
  }
  if (act === 'deleteUser') {
    const u = await db.get('u:' + body.id);
    if (!u) fail(404, 'user');
    await db.set(`arc:${u.cls}:${canon(u.full || u.name)}`, u); // javoblar arxivda qoladi
    await db.del('u:' + u.id, `nm:${u.cls}:${canon(u.full || u.name)}`);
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
        c.classes[k] = { ...(c.classes[k] || {}), teacher: String(p.classes[k].teacher ?? cfg.classes[k].teacher).slice(0, 80) };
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
        contact: L.contact ? { uz: String(L.contact.uz || '').slice(0, 160), ru: String(L.contact.ru || '').slice(0, 160) } : cur.contact,
        logoSite: cur.logoSite || false, logoCert: cur.logoCert || false,
      };
    }
    if (p.cert) {
      const cur = { ...cfg.cert };
      if (typeof p.cert.on === 'boolean') cur.on = p.cert.on;
      for (const k of ['role', 'director', 'date']) if (p.cert[k] != null) cur[k] = String(p.cert[k]).trim().slice(0, 80);
      c.cert = cur;
    }
    await db.set('cfg', c);
    return { ok: true };
  }
  if (act === 'setSign') {
    const c = (await db.get('cfg')) || {};
    c.cert = { ...cfg.cert, sign: false };
    if (!body.img) await db.del('logo:sign');
    else {
      const s = String(body.img);
      if (!/^data:image\/(png|jpeg|webp);base64,/.test(s) || s.length > 400000) fail(400, 'logo');
      await db.set('logo:sign', s);
      c.cert.sign = Date.now();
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
      const p = await puzzleFor(d, grade(u.cls), u.id);
      r.ok = !r.late && !r.annul && isCorrect(r.v, p.a);
      if (r.ok) ok.push(u);
    }
    ok.sort((a, b) => a.ans[d].t - b.ans[d].t).forEach((u, i) => { u.ans[d].gold = i < cfg.goldTop; });
    users.forEach((u) => { if (u.ans[d] && !u.ans[d].ok) u.ans[d].gold = false; });
    for (const u of users) if (u.ans[d]) await db.set('u:' + u.id, u);
    await db.set('ok:' + d, ok.length);
    return { ok: true, correct: ok.length };
  }
  if (act === 'today') {
    const ck = clock(cfg);
    const cur = Math.min(DAYS, Math.max(1, ck.day));
    const day = Math.max(1, Math.min(cur, Number(body.day) || cur));
    return { day, cur, started: ck.day >= 1, answerUntil: day === ck.day ? ck.answerUntil : null, now: Date.now(), classes: await dayStatus(cfg, day), links: await teacherLinks() };
  }
  if (act === 'regenLink') {
    const cls = String(body.cls || '');
    if (!CLASSES.includes(cls)) fail(400, 'cls');
    const c = (await db.get('cfg')) || {};
    c.tlinks = { ...(c.tlinks || {}), [cls]: rid(16) };
    await db.set('cfg', c);
    return { ok: true };
  }
  if (act === 'setLive') {
    const c = (await db.get('cfg')) || {};
    const cur = { ...cfg.live, ...(c.live || {}) };
    const p = body.live || {};
    if (p.at) { const t = Number(p.at); if (t > 0) cur.at = t; }
    if (p.dur != null) cur.dur = Math.max(1, Math.min(60, Number(p.dur) || 10));
    if (p.late != null) cur.late = Math.max(1, Math.min(120, Number(p.late) || 15));
    if (typeof p.published === 'boolean') cur.published = p.published;
    if (p.finalist) { const { cls, id } = p.finalist; if (CLASSES.includes(cls)) { cur.finalists = { ...(cur.finalists || {}) }; if (id) cur.finalists[cls] = String(id); else delete cur.finalists[cls]; } }
    if (Array.isArray(p.qs)) {
      cur.qs = p.qs.slice(0, 10).map((x) => ({
        q: { uz: String(x.q?.uz || '').slice(0, 400), ru: String(x.q?.ru || '').slice(0, 400) },
        a: (x.a || []).map((y) => String(y).trim().slice(0, 60)).filter(Boolean).slice(0, 20),
        show: { uz: String(x.show?.uz || '').slice(0, 60), ru: String(x.show?.ru || '').slice(0, 60) },
      })).filter((x) => x.q.uz && x.a.length);
    }
    c.live = cur;
    await db.set('cfg', c);
    return { ok: true };
  }
  if (act === 'tieStart') {
    const s = (x) => String(x || '').trim().slice(0, 400);
    const q = { uz: s(body.q && body.q.uz), ru: s(body.q && body.q.ru) };
    const a = (Array.isArray(body.a) ? body.a : []).map((x) => String(x).trim().slice(0, 60)).filter(Boolean).slice(0, 20);
    if (!q.uz || !q.ru || !a.length) fail(400, 'pz');
    const now = Date.now();
    const { rows, tied } = await liveResults(cfg, await allUsers());
    const ties = cfg.live.ties || [];
    if (now < cfg.live.at || rows.some((r) => !r.over)) fail(400, 'liveopen');
    if (ties.length && now <= ties.at(-1).end + 3000) fail(400, 'tieopen');
    if (!tied.length) fail(400, 'notie');
    const at = now + 15000; // hamma sahifada bir vaqtda ochilishi uchun
    const sec = Math.max(20, Math.min(600, Number(body.sec) || 60));
    const c = (await db.get('cfg')) || {};
    c.live = { ...(c.live || {}), ties: [...ties, { at, end: at + sec * 1000, ids: tied.flat(), q, a }] };
    await db.set('cfg', c);
    return { ok: true, n: tied.flat().length };
  }
  if (act === 'tieCancel') {
    const c = (await db.get('cfg')) || {};
    c.live = { ...(c.live || {}), ties: (cfg.live.ties || []).slice(0, -1) };
    await db.set('cfg', c);
    return { ok: true };
  }
  if (act === 'setRoster') {
    const cls = String(body.cls || '');
    if (!CLASSES.includes(cls)) fail(400, 'cls');
    const list = [...new Set((Array.isArray(body.list) ? body.list : []).map((x) => String(x).replace(/\s+/g, ' ').trim()).filter((x) => x.length >= 3).map((x) => x.slice(0, 80)))].slice(0, 60);
    if (!list.length) fail(400, 'roster');
    const o = (await db.get('roster')) || {};
    o[cls] = list;
    await db.set('roster', o);
    return { ok: true, n: list.length };
  }
  if (act === 'regenPin') {
    const cls = String(body.cls || ''), full = String(body.full || '');
    const roster = await getRoster();
    if (!CLASSES.includes(cls) || !roster[cls].includes(full)) fail(400, 'name');
    const pins = await getPins(roster);
    let np = newPin(); while (np === pins[cls][full]) np = newPin();
    pins[cls][full] = np;
    await db.set('pins', pins);
    await db.del(`pf:${cls}:${hash(full).slice(0, 12)}`); // bloklanish olib tashlanadi
    return { ok: true, pin: np };
  }
  if (act === 'regenPins') {
    const cls = String(body.cls || '');
    if (!CLASSES.includes(cls)) fail(400, 'cls');
    const roster = await getRoster();
    const pins = await getPins(roster);
    pins[cls] = {};
    for (const n of roster[cls]) pins[cls][n] = newPin();
    await db.set('pins', pins);
    return { ok: true };
  }
  if (act === 'reset') {
    if (body.confirm !== 'TOZALASH') fail(400, 'confirm');
    const keys = [];
    for (const p of ['u:', 'nm:', 'code:', 'ok:', 'an:', 'lk:', 'op:', 'pf:', 'lv:', 'ls:', 'tb:', 'arc:', 'cls:']) keys.push(...(await db.keys(p)));
    keys.push('users');
    for (let i = 0; i < keys.length; i += 200) await db.del(...keys.slice(i, i + 200));
    const c = (await db.get('cfg')) || {};
    c.final = false; c.testDay = null; c.paused = false;
    if (c.live) { c.live.finalists = {}; c.live.published = false; c.live.ties = []; }
    await db.set('cfg', c);
    return { ok: true, removed: keys.length };
  }
  fail(400, 'action');
}
