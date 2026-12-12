// Kunlik faollik: admin panel va sinf rahbari sahifasi uchun umumiy ko'rinish
(() => {
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hm = (ms) => { const d = new Date(ms + 5 * 3600000); return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0'); };
const short = (full) => String(full).trim().split(/\s+/).slice(0, 2).join(' ');
const T = {
  uz: { done: 'Javob berdi', late: 'Vaqti tugagaç yubordi', open: 'Oçdi — yozmoqda', expired: 'Oçdi, vaqti tugadi', wait: 'Hali oçmadi', none: 'Arçaga qöşilmagan',
    head: (d, n) => `${d} / ${n} javob berdi`, rem: 'Eslatma matnini nusxalaş', copied: 'Nusxalandi — sinf guruhiga taşlang',
    remText: (c, list, none, until, url) => `🎄 ${c}, bugungi jumboqqa hali javob bermaganlar (${list.length}):\n${list.map((n, i) => `${i + 1}. ${n}`).join('\n')}${none.length ? `\n\nArçaga hali qöşilmaganlar (${none.length}): ${none.join(', ')}` : ''}\n\nJumboq bugun soat ${until} gaça oçiq — ulguringlar! 💪\n👉 ${url}`,
    allDone: (c) => `🎄 ${c} — barça bugungi jumboqqa javob berdi! Barakalla! 👏` },
  ru: { done: 'Ответил(а)', late: 'Отправил(а) после времени', open: 'Открыл(а) — пишет', expired: 'Открыл(а), время вышло', wait: 'Ещё не открывал(а)', none: 'Не на ёлке',
    head: (d, n) => `Ответили ${d} из ${n}`, rem: 'Скопировать напоминание', copied: 'Скопировано — отправьте в группу класса',
    remText: (c, list, none, until, url) => `🎄 ${c}, сегодняшнее задание ещё не решили (${list.length}):\n${list.map((n, i) => `${i + 1}. ${n}`).join('\n')}${none.length ? `\n\nЕщё не повесили игрушку на ёлку (${none.length}): ${none.join(', ')}` : ''}\n\nЗадание открыто сегодня до ${until} — успейте! 💪\n👉 ${url}`,
    allDone: (c) => `🎄 ${c} — все ответили на сегодняшнее задание! Молодцы! 👏` },
};
const COL = { done: '#1f8a5b', late: '#b3362b', open: '#1d8f9a', expired: '#8a5c12', wait: '#5b6480', none: '#9aa3b8' };
const ORDER = { wait: 0, none: 1, open: 2, expired: 3, late: 4, done: 5 };

function card(c, o) {
  const L = o.lang || 'uz', t = T[L];
  const pct = c.total ? Math.round((c.done / c.total) * 100) : 0;
  const rows = [...c.rows].sort((a, b) => ORDER[a.st] - ORDER[b.st] || a.full.localeCompare(b.full));
  const counts = ['done', 'open', 'expired', 'wait', 'none', 'late'].map((k) => [k, c.rows.filter((r) => r.st === k).length]).filter(([, n]) => n);
  return `<section class="mcard" data-cls="${esc(c.cls)}">
    <div class="mh"><div><b class="mc">${esc(c.cls)}</b> <span class="mt">${esc(c.teacher)}</span></div><b class="mp" style="color:${pct >= 80 ? COL.done : pct >= 50 ? '#8a5c12' : COL.late}">${pct}%</b></div>
    <div class="mbar"><i style="width:${pct}%"></i></div>
    <div class="ms">${esc(t.head(c.done, c.total))} · ${counts.map(([k, n]) => `<span style="color:${COL[k]}">${esc(t[k])}: ${n}</span>`).join(' · ')}</div>
    ${o.compact ? '' : `<ul class="ml">${rows.map((r) => `<li><span class="dot" style="background:${COL[r.st]}"></span><span class="nm">${esc(o.full ? r.full : short(r.full))}</span><span class="st" style="color:${COL[r.st]}">${esc(t[r.st])}${r.at && (r.st === 'done' || r.st === 'late' || r.st === 'open') ? ' · ' + hm(r.at) : ''}</span></li>`).join('')}</ul>`}
    ${o.today ? `<button type="button" class="mrem" data-rem="${esc(c.cls)}">${esc(t.rem)}</button>` : ''}
  </section>`;
}
function reminder(c, o) {
  const L = o.lang || 'uz', t = T[L];
  const left = c.rows.filter((r) => r.st === 'wait').map((r) => short(r.full));
  const none = c.rows.filter((r) => r.st === 'none').map((r) => short(r.full));
  if (!left.length && !none.length) return t.allDone(c.cls);
  return t.remText(c.cls, left, none, o.until || '22:00', o.url);
}
async function copy(text, btn, lang) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch { /* yo'q */ } ta.remove();
  }
  if (btn) { const old = btn.textContent; btn.textContent = T[lang || 'uz'].copied; setTimeout(() => { btn.textContent = old; }, 2500); }
}
const CSS = `.mcard{background:#fff;border:1px solid #e2dccb;border-radius:14px;padding:14px 16px;margin-bottom:12px;color:#1a2340}
.mh{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.mc{font-size:20px}.mt{color:#5b6480;font-size:13px}.mp{font-size:22px}
.mbar{height:10px;border-radius:5px;background:#eee7d6;margin:8px 0;overflow:hidden}.mbar i{display:block;height:100%;background:#1f8a5b;border-radius:5px}
.ms{font-size:13px;color:#5b6480;line-height:1.5}.ml{list-style:none;padding:0;margin:10px 0 0;columns:2 260px;column-gap:24px}
.ml li{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #f1ecdf;break-inside:avoid;font-size:14px}
.ml .dot{width:10px;height:10px;border-radius:50%;flex:none}.ml .nm{flex:1;font-weight:700}.ml .st{font-size:12px;font-weight:700;white-space:nowrap}
.mrem{margin-top:10px;height:40px;padding:0 16px;border:0;border-radius:10px;background:#f0c35a;color:#1a2340;font-weight:800;cursor:pointer;font-size:14px}`;
window.Monitor = { card, reminder, copy, CSS, hm };
})();
