// Matn bilan ishlash: yangi alifbo, javoblarni solishtirish, yomon so'zlar filtri.

// Oddiy lotin → yangi alifbo (o'→ö, g'→ğ, sh→ş, ch→ç). {…} ichidagi qismlar o'zgarmaydi.
export function uz(s) {
  return s.split(/(\{[^}]*\})/).map((part) => {
    if (part.startsWith('{')) return part.slice(1, -1);
    return part
      .replace(/O['‘’ʻ`]/g, 'Ö').replace(/o['‘’ʻ`]/g, 'ö')
      .replace(/G['‘’ʻ`]/g, 'Ğ').replace(/g['‘’ʻ`]/g, 'ğ')
      .replace(/SH/g, 'Ş').replace(/Sh/g, 'Ş').replace(/sh/g, 'ş')
      .replace(/CH/g, 'Ç').replace(/Ch/g, 'Ç').replace(/ch/g, 'ç');
  }).join('');
}

const CYR = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh',
  ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h',
};

// Solishtirish uchun yagona ko'rinish: kichik harf, ö/o'/о → o, kirill → lotin, belgilarsiz.
export function canon(s) {
  let t = String(s || '').toLowerCase().normalize('NFC');
  t = t.replace(/[‘’ʻʼ`´']/g, "'");
  t = t.replace(/ö/g, 'o').replace(/ğ/g, 'g').replace(/ş/g, 'sh').replace(/ç/g, 'ch');
  t = t.replace(/o'/g, 'o').replace(/g'/g, 'g');
  t = t.replace(/[а-яёўқғҳ]/g, (c) => CYR[c] ?? c);
  t = t.replace(/−|–|—/g, '-');
  t = t.replace(/(\d)[\s ](?=\d{3}\b)/g, '$1');
  t = t.replace(/(\d),(\d)/g, '$1.$2');
  t = t.replace(/[^a-z0-9.\- ]/g, ' ').replace(/\s+/g, ' ').trim();
  return t;
}

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  return d[a.length][b.length];
}

const FILLER = /\b(ta|dona|sht|shtuk|gradus|daraja|marta|metr|m|sm|km|mln|million|soat|kun|yil|yili|asr|sekund|s|v|volt|a|amper|n|nyuton|kvt|kvt.?soat|kwh|m\/s|mol|sayyora|sayyorasi|planeta|gorod|shahar|shahri|okean|okeani|tizma|tizmasi|qutidan|quti|yorliqli|the|a|an|to|ga|da)\b/g;

// Javob to'g'rimi? accepted — qabul qilinadigan variantlar ro'yxati.
export function isCorrect(input, accepted) {
  const raw = canon(input);
  if (!raw) return false;
  const num = raw.replace(/\s/g, '').match(/^-?\d+(\.\d+)?/);
  for (const a of accepted) {
    const ca = canon(a);
    if (/^-?\d+(\.\d+)?$/.test(ca)) {
      if (num && Number(num[0]) === Number(ca)) {
        const rest = raw.replace(/\s/g, '').slice(num[0].length);
        if (!/\d/.test(rest)) return true;
      }
      continue;
    }
    if (raw === ca) return true;
    const stripped = raw.replace(FILLER, ' ').replace(/\s+/g, ' ').trim();
    if (stripped === ca || stripped.replace(/[\s-]/g, '') === ca.replace(/[\s-]/g, '')) return true;
    if (ca.length >= 6 && lev(stripped.replace(/[\s-]/g, ''), ca.replace(/[\s-]/g, '')) <= 1) return true;
  }
  return false;
}

// Yomon so'zlar. Uzun ildizlar so'z ichida ham qidiriladi, qisqalari faqat butun so'z sifatida.
const ROOTS = [
  'blya', 'blyat', 'pizd', 'pzd', 'xuy', 'huy', 'ebat', 'yebat', 'eban', 'yoban', 'ebal', 'yebal', 'zaeb', 'mudak',
  'gandon', 'pidor', 'pidar', 'zalup', 'shlyux', 'shlyuh', 'suchk', 'debil', 'dolbo', 'dalbay', 'dolbay',
  'qotoq', 'qotaq', 'jalab', 'qanjiq', 'skay', 'sikay', 'sikish', 'sikib', 'siktir', 'kotak', 'kutak', 'jinni', 'axmoq',
  'ahmoq', 'tentak', 'iflos', 'haromi', 'xaromi', 'fuck', 'shit', 'bitch', 'asshole', 'idiot', 'ublyud',
  'tupoy', 'tupaya', 'kretin', 'chmo', 'nahuy', 'naxuy',
];
const WORDS = new Set(['sik', 'sikdi', 'eshak', 'suka', 'suki', 'cyka', 'tvar', 'gad', 'lox', 'loh', 'urod', 'pedik', 'jop', 'jopa', 'zhopa', 'dura', 'durak']);

export function isBad(s) {
  let t = canon(s).replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/\$/g, 's');
  t = t.replace(/(.)\1{2,}/g, '$1$1');
  const words = t.split(/[\s.\-]+/).filter(Boolean);
  if (words.some((w) => WORDS.has(w))) return true;
  const glued = t.replace(/[\s.\-]/g, '');
  return ROOTS.some((r) => glued.includes(r));
}

export function cleanName(s) {
  return String(s || '').replace(/\s+/g, ' ').trim().slice(0, 40);
}
export function validName(s) {
  return /^[\p{L}][\p{L}'‘’ʻʼ\- ]{1,38}[\p{L}]$/u.test(s) && s.split(' ').length <= 4;
}
