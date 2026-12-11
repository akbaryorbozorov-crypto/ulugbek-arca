// Ma'lumotlar bazasi: Vercel'da Upstash Redis, kompyuterda sinash uchun xotira (Map).
import { Redis } from '@upstash/redis';

// Vercel ulanish nomiga prefiks qo'shishi mumkin (masalan ARCA_KV_REST_API_URL)
const env = process.env;
const pick = (suffix) => env['UPSTASH_REDIS_' + suffix] || env['KV_' + suffix]
  || Object.entries(env).find(([k, v]) => v && (k.endsWith('_KV_' + suffix) || k.endsWith('_UPSTASH_REDIS_' + suffix)))?.[1];
const url = pick('REST_API_URL') || pick('REST_URL');
const token = pick('REST_API_TOKEN') || pick('REST_TOKEN');

function memoryDb() {
  const m = globalThis.__arcaMem || (globalThis.__arcaMem = new Map());
  const clone = (v) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
  return {
    kind: 'memory',
    async get(k) { return m.has(k) ? clone(m.get(k)) : null; },
    async set(k, v, opt) {
      if (opt && opt.nx && m.has(k)) return null;
      m.set(k, clone(v));
      return 'OK';
    },
    async del(...ks) { ks.forEach((k) => m.delete(k)); return ks.length; },
    async incr(k) { const v = (Number(m.get(k)) || 0) + 1; m.set(k, v); return v; },
    async incrWithTtl(k) { return this.incr(k); },
    async sadd(k, ...vs) { const s = new Set(m.get(k) || []); vs.forEach((v) => s.add(v)); m.set(k, [...s]); return 1; },
    async srem(k, ...vs) { const s = new Set(m.get(k) || []); vs.forEach((v) => s.delete(v)); m.set(k, [...s]); return 1; },
    async smembers(k) { return clone(m.get(k) || []); },
    async mget(...ks) { return ks.map((k) => (m.has(k) ? clone(m.get(k)) : null)); },
    async keys(prefix) { return [...m.keys()].filter((k) => k.startsWith(prefix)); },
  };
}

function redisDb() {
  const r = new Redis({ url, token });
  const parse = (v) => {
    if (typeof v !== 'string') return v;
    try { return JSON.parse(v); } catch { return v; }
  };
  return {
    kind: 'redis',
    async get(k) { return parse(await r.get(k)); },
    async set(k, v, opt) { return r.set(k, JSON.stringify(v), opt && opt.nx ? { nx: true } : undefined); },
    async del(...ks) { return ks.length ? r.del(...ks) : 0; },
    async incr(k) { return r.incr(k); },
    async incrWithTtl(k, sec) {
      const v = await r.incr(k);
      if (v === 1) await r.expire(k, sec);
      return v;
    },
    async sadd(k, ...vs) { return r.sadd(k, ...vs); },
    async srem(k, ...vs) { return r.srem(k, ...vs); },
    async smembers(k) { return r.smembers(k); },
    async mget(...ks) { if (!ks.length) return []; return (await r.mget(...ks)).map(parse); },
    async keys(prefix) {
      const out = []; let cursor = '0';
      do {
        const [next, batch] = await r.scan(cursor, { match: prefix + '*', count: 500 });
        cursor = String(next); out.push(...batch);
      } while (cursor !== '0');
      return out;
    },
  };
}

export const db = url && token ? redisDb() : memoryDb();
