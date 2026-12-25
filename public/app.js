// Mirzo Uluğbek arçasi — sahifa mantig'i
(() => {
'use strict';

// ---------- Matnlar ----------
const T = {
  uz: {
    navArca: 'Arça', navJumboq: 'Jumboq', navReyting: 'Reyting', navMen: 'Men', lang: 'RU',
    dayLine: (d) => `12–25-dekabr · bugun ${d}-kun`, before: '12–25-dekabr · tez orada boşlanadi', after: '12–25-dekabr · tanlov yakunlandi',
    sky: (l) => `Osmonda <b class="y">${l} / 15</b> yulduz yondi`,
    skyToday: (n) => ` · bugun <b class="t">${n}</b> kişi javob berdi`,
    skyRule: (t) => `Har kuni kamida ${t} ta tögri javob yiğilsa, yangi yulduz yonadi`,
    hint: 'Kattalaştiring yoki öyinçoqni bosing', legend: 'Rang — sinf · kattaligi — topilgan jumboqlar',
    hung: (n) => `<b>${n}</b> öyinçoq osildi`, lead: (c) => `Yetakçi sinf: <b class="t">${c}</b>`,
    cta: 'Bugungi jumboq', ctaJoin: 'Arçaga qöşil', ctaSeen: 'Javob berilgan — natija ertaga',
    pts: (p, s) => `${p} ball · ${s} ta jumboq`, leadOf: (c) => `👑 ${c} sinf yetakçisi`, noWish: '',
    joinT: 'Arçaga qöşil', joinLead: 'Sinfingni va ismingni tanla, sinf rahbaringdan olgan PIN-kodni yoz. Jumboqlar sinfingga mos keladi.',
    pickL: 'Isming', pickPh: 'Röyxatdan tanla…', joinedMark: '(qöşilgan)', pinL: 'PIN-kod (sinf rahbaring bergan qoğozda)', pinPh: '4 ta raqam', backT: 'Sen avval röyxatdan ötgansan — natijalaring saqlangan. PIN-kod bilan kir. PIN-kodni unutgan bölsang, yangi kod uçun adminga murojaat qiling.', helpT: 'PIN-kod bilan muammo bölsa:', enter: 'Kiriş', pickCls: 'Avval sinfingni tanla',
    pledge: 'Javobni özim topaman: hech kimdan söramayman va internetdan qidirmayman.', otherDev: 'Boşqa telefondan kiriş uçun: sinfingni, ismingni tanla va PIN-kodingni yoz.',
    nameL: 'Ism va familiya', namePh: 'Masalan, Aziza Karimova', clsL: 'Sinfing', aHint: 'A sinflar — özbekça', bHint: 'B sinflar — на русском', fullS: 'töldi',
    wishL: 'Yangi yil tilaging', wishPh: 'Masalan: Hammaga omad va yaxşi baholar!', wishNote: 'Tilaging arçada hammaga körinadi',
    warn: 'Haqoratli yoki yomon söz bor tilak qabul qilinmaydi.', hang: 'Öyinçoqni osiş',
    haveCode: 'Boşqa telefondan kirmoqçimisan? Kiriş kodingni yoz:', codeL: 'Kiriş kodi', codeBtn: 'Kiriş',
    welcome: 'Öyinçoğing arçaga osildi!', welcomeBack: 'Sen avval röyxatdan ötgansan — natijalaring saqlangan. Xush kelibsan!', welcomeCode: 'Kiriş kodingni saqlab qöy — boşqa telefondan kiriş uçun kerak böladi:',
    qT: 'Bugungi jumboq', forCls: (c) => `${c} sinf uçun`, ansL: 'Javobing', ansPh: 'Javobni yoz', send: 'Javobni yuboriş',
    rule: 'Bitta uriniş. Tögri javob ertaga soat 08:00 da oçiladi.', closesIn: 'Jumboq yopilişiga:',
    openT: (m) => `Jumboqni oçganingdan keyin javob uçun ${m} daqiqa vaqting böladi. Tayyor bölganingda oç.`, openBtn: 'Jumboqni oçiş', openUntil: (h) => `Bugungi jumboq soat ${h} gaça oçiq.`,
    left: 'Qolgan vaqt:', expired: 'Vaqt tugadi. Ertangi jumboqni boy berma!', dayClosed: (h) => `Bugungi jumboq soat ${h} da yopildi. Ertangi jumboq soat 08:00 da oçiladi.`, lateT: 'Vaqt tugaganidan keyin yuborildi', honest: 'Javobni özing top — halollik ham ball!',
    sent: 'Javobing qabul qilindi', sentNote: 'Savol yaşirildi. Natija va tögri javob ertaga soat 08:00 da ma\'lum böladi.', yourAns: 'Javobing:',
    prevT: 'Keçagi jumboq', correct: 'Tögri javob:', right: 'Sen topding! +10 ball', gold: 'Oltin şar! Birinçilardan bölib topding: +15 ball',
    wrong: 'Bu safar topilmadi', noAns: 'Javob bermagansan', solvedIn: (c, n) => `${c} sinfidan ${n} kişi topdi`,
    beforeT: 'Birinçi jumboq 12-dekabr soat 08:00 da oçiladi', startsIn: 'Boşlanişiga:', endedT: 'Barça jumboqlar tugadi. Natijalarni Reyting böliminda kör!',
    paused: 'Jumboqlar vaqtinça töxtatilgan. Birozdan keyin qayta kir.', needJoin: 'Jumboq yeçiş uçun avval arçaga qöşil.',
    streak: (n) => `${n} kunlik seriya`, day: (d) => `${d}-kun`, dateOf: (d) => `${11 + d}-dekabr`, kun: 'kun',
    rT: 'Reyting', tCls: 'Sinflar', tPup: 'Öquvçilar', clsNote: (u) => `Bir öquvçiga örtaça ball · ${u} kun natijasi`,
    noneYet: 'Natijalar birinçi kun yopilgandan keyin (13-dekabr, 08:00) paydo böladi.', topT: 'Eng yaxşi öquvçilar', fastT: (d) => `${d} – birinçi tögri javob bergan 10 nafar`, fastNone: 'Bu kuni tögri javob bölmadi.', fastSoon: 'Har kuni soat 08:00 da kecha birinçi tögri javob bergan 10 nafar şu yerda çiqadi.', allT: 'Umumiy reyting', ball: 'ball', myPlace: (p, t) => `Sening öring: ${p} / ${t}`,
    certT: 'Sertifikating tayyor!', certP: 'Isming yozilgan sertifikatni oç, rasm qilib saqla yoki ulaş.', certB: 'Sertifikatni oçiş',
    menT: 'Mening sahifam', sPts: 'Ball', sSolved: 'Topilgan jumboq', sGold: 'Oltin şar', sStreak: 'Eng uzun seriya',
    codeT: 'Kiriş kodi', codeNote: 'Boşqa telefondan kiriş uçun shu kodni yoz. Uni hech kimga berma.', histT: 'Kunlar',
    myWish: 'Tilaging', wishHidden: 'Admin tomonidan yaşirilgan', logout: 'Bu telefondan çiqiş', logoutQ: 'PIN-kodingni bilasanmi? Çiqqandan keyin faqat PIN-kod bilan kira olasan.', yes: 'Ha, çiqiş', no: 'Yöq',
    finalT: 'Natijalar e\'lon qilindi!', winCls: 'Ğolib sinf', winners: 'Eng yaxşi öquvçilar',
    lvGo: (n, m) => `${n} ta savol, ${m} daqiqa. Vaqting «Boşlaş»ni bosganingdan keyin yura boşlaydi.`, lvGoB: 'Boşlaş', lvGoT: (h) => `Boşlaş mumkin bölgan vaqt: soat ${h} gaça.`,
    tbT: 'Qöşimça savol', tbP: 'Natijalar teng çiqdi. Kim birinçi bölib tögri javob bersa, öşa yuqorida turadi.', tbSoon: 'Savol oçilişiga:', tbSend: 'Javobni yuboriş', tbSent: 'Javobing qabul qilindi! Natijani kut.', tbOver: 'Qöşimça savol vaqti tugadi. Natijani kut.',
    lvT: 'Jonli final', lvYou: 'Tabriklaymiz, sen sinfingdan finalga çiqding!', lvWhen: (d) => `Final ${d} da boşlanadi. Unga maktabda, sinf rahbaring körsatgan xonada qatnaşasan.`, lvStarts: 'Boşlanişiga:', lvLeft: 'Finalgaça qolgan vaqt:', lvRule: (n, m) => `${n} ta savol, ${m} daqiqa. Barça javoblarni yozib, bir marta yuborasan.`, lvSend: 'Final javoblarini yuboriş', lvSent: 'Final javoblaring qabul qilindi! Natijalar tez orada e\'lon qilinadi.', lvOver: 'Final yakunlandi.', lvRes: 'Jonli final natijalari', lvOf: (c, n) => `${c} / ${n}`,
    err: {
      name: 'Ismingni röyxatdan tanla.', badname: 'Ismda nomaqbul söz bor.', badwish: 'Tilagingda nomaqbul söz bor. Iltimos, boşqaça yoz.',
      wish: 'Tilak yoz (kamida 3 ta harf).', full: 'Bu sinf töldi. Adminga murojaat qiling.', exists: 'Bu sinfda bu ism allaqaçon bor. Agar bu sen bölsang, pastda kiriş kodingni yoz.',
      code: 'Kod notögri.', pin: 'PIN-kod notögri. Yangi kod uçun adminga murojaat qiling.', pinlock: 'Juda köp notögri urinish. 15 daqiqadan keyin qayta urinib kör yoki yangi kod uçun adminga murojaat qiling.', final: 'Tanlov yakunlangan.', net: 'Internet bilan muammo. Qayta urinib kör.', cls: 'Sinfingni tanla.', already: 'Bugun javob berib bölgansan.',
      closed: 'Bu jumboq yopilgan.', notfinalist: 'Sen finalçi emassan.', late: 'Vaqt tugadi — javob qabul qilinmadi.', notopen: 'Avval jumboqni oç.', paused: 'Jumboqlar vaqtinça töxtatilgan.', empty: 'Javobni yoz.', auth: 'Qayta kiriş kerak.', nodb: 'Sayt hali sozlanmoqda. Birozdan keyin kiring.', server: 'Serverda xatolik. Birozdan keyin urinib kör.',
    },
  },
  ru: {
    navArca: 'Ёлка', navJumboq: 'Задание', navReyting: 'Рейтинг', navMen: 'Я', lang: 'UZ',
    dayLine: (d) => `12–25 декабря · сегодня день ${d}`, before: '12–25 декабря · скоро начнётся', after: '12–25 декабря · конкурс завершён',
    sky: (l) => `На небе зажглось <b class="y">${l} / 15</b> звёзд`,
    skyToday: (n) => ` · сегодня ответили <b class="t">${n}</b>`,
    skyRule: (t) => `Если за день набрать хотя бы ${t} правильных ответов, зажигается новая звезда`,
    hint: 'Увеличьте или нажмите на игрушку', legend: 'Цвет — класс · размер — решённые задания',
    hung: (n) => `<b>${n}</b> игрушек на ёлке`, lead: (c) => `Лидирует: <b class="t">${c}</b>`,
    cta: 'Задание дня', ctaJoin: 'Повесить игрушку', ctaSeen: 'Ответ отправлен — итог завтра',
    pts: (p, s) => `${p} баллов · решено ${s}`, leadOf: (c) => `👑 лидер ${c}`, noWish: '',
    joinT: 'Присоединяйся', joinLead: 'Выбери класс и своё имя, введи PIN-код с листочка от классного руководителя. Задания будут для твоего класса.',
    pickL: 'Твоё имя', pickPh: 'Выбери из списка…', joinedMark: '(уже на ёлке)', pinL: 'PIN-код (на листочке от классного руководителя)', pinPh: '4 цифры', backT: 'Ты уже регистрировался(ась) — результаты сохранены. Войди с PIN-кодом. Если забыл(а) PIN-код, обратитесь к администратору за новым кодом.', helpT: 'Проблема с PIN-кодом?', enter: 'Войти', pickCls: 'Сначала выбери класс',
    pledge: 'Я найду ответ сам(а): ни у кого не спрошу и не буду искать в интернете.', otherDev: 'Чтобы войти с другого телефона: выбери класс, имя и введи PIN-код.',
    nameL: 'Имя и фамилия', namePh: 'Например, Азиза Каримова', clsL: 'Твой класс', aHint: 'A классы — özbekça', bHint: 'Б классы — на русском', fullS: 'мест нет',
    wishL: 'Новогоднее пожелание', wishPh: 'Например: Всем удачи и хороших оценок!', wishNote: 'Пожелание увидят все на ёлке',
    warn: 'Пожелания с грубыми или оскорбительными словами не принимаются.', hang: 'Повесить игрушку',
    haveCode: 'Входишь с другого телефона? Введи свой код:', codeL: 'Код входа', codeBtn: 'Войти',
    welcome: 'Твоя игрушка на ёлке!', welcomeBack: 'Ты уже регистрировался(ась) — твои результаты сохранены. С возвращением!', welcomeCode: 'Сохрани код входа — он нужен, чтобы войти с другого телефона:',
    qT: 'Задание дня', forCls: (c) => `для ${c} класса`, ansL: 'Твой ответ', ansPh: 'Напиши ответ', send: 'Отправить ответ',
    rule: 'Одна попытка. Правильный ответ откроется завтра в 08:00.', closesIn: 'До закрытия:',
    openT: (m) => `После открытия задания у тебя будет ${m} мин. на ответ. Открывай, когда будешь готов(а).`, openBtn: 'Открыть задание', openUntil: (h) => `Сегодняшнее задание открыто до ${h}.`,
    left: 'Осталось:', expired: 'Время вышло. Не пропусти завтрашнее задание!', dayClosed: (h) => `Сегодняшнее задание закрылось в ${h}. Следующее откроется завтра в 08:00.`, lateT: 'Отправлено после окончания времени', honest: 'Найди ответ сам(а) — честность тоже в счёт!',
    sent: 'Ответ принят', sentNote: 'Вопрос скрыт. Результат и правильный ответ — завтра в 08:00.', yourAns: 'Твой ответ:',
    prevT: 'Вчерашнее задание', correct: 'Правильный ответ:', right: 'Верно! +10 баллов', gold: 'Золотой шар! Ты среди первых: +15 баллов',
    wrong: 'В этот раз не получилось', noAns: 'Ты не отвечал(а)', solvedIn: (c, n) => `В ${c} верно ответили: ${n}`,
    beforeT: 'Первое задание откроется 12 декабря в 08:00', startsIn: 'До начала:', endedT: 'Все задания завершены. Смотри итоги в разделе «Рейтинг»!',
    paused: 'Задания временно приостановлены. Зайди чуть позже.', needJoin: 'Чтобы решать задания, сначала повесь свою игрушку.',
    streak: (n) => `${n} дн. подряд`, day: (d) => `День ${d}`, dateOf: (d) => `${11 + d} декабря`, kun: 'дн.',
    rT: 'Рейтинг', tCls: 'Классы', tPup: 'Ученики', clsNote: (u) => `Средний балл на ученика · итоги ${u} дн.`,
    noneYet: 'Результаты появятся после закрытия первого дня (13 декабря, 08:00).', topT: 'Лучшие ученики', fastT: (d) => `${d} – первые 10 правильных ответов`, fastNone: 'В этот день правильных ответов не было.', fastSoon: 'Каждый день в 08:00 здесь появятся 10 учеников, первыми ответивших правильно накануне.', allT: 'Общий рейтинг', ball: 'балл.', myPlace: (p, t) => `Твоё место: ${p} / ${t}`,
    certT: 'Твой сертификат готов!', certP: 'Открой именной сертификат, сохрани его картинкой или поделись.', certB: 'Открыть сертификат',
    menT: 'Моя страница', sPts: 'Баллы', sSolved: 'Решено заданий', sGold: 'Золотые шары', sStreak: 'Лучшая серия',
    codeT: 'Код входа', codeNote: 'Введи этот код, чтобы войти с другого телефона. Никому его не давай.', histT: 'Дни',
    myWish: 'Твоё пожелание', wishHidden: 'Скрыто администратором', logout: 'Выйти на этом телефоне', logoutQ: 'Ты помнишь PIN-код? После выхода войти можно только с PIN-кодом.', yes: 'Да, выйти', no: 'Нет',
    finalT: 'Итоги объявлены!', winCls: 'Класс-победитель', winners: 'Лучшие ученики',
    lvGo: (n, m) => `${n} вопросов, ${m} минут. Время пойдёт после того, как ты нажмёшь «Начать».`, lvGoB: 'Начать', lvGoT: (h) => `Начать можно до ${h}.`,
    tbT: 'Дополнительный вопрос', tbP: 'Результаты равны. Выше будет тот, кто первым ответит правильно.', tbSoon: 'Вопрос откроется через:', tbSend: 'Отправить ответ', tbSent: 'Ответ принят! Жди результатов.', tbOver: 'Время дополнительного вопроса вышло. Жди результатов.',
    lvT: 'Живой финал', lvYou: 'Поздравляем, ты вышел(ла) в финал от своего класса!', lvWhen: (d) => `Финал начнётся ${d}. Он проходит в школе, в кабинете, который укажет классный руководитель.`, lvStarts: 'До начала:', lvLeft: 'До конца финала:', lvRule: (n, m) => `${n} вопросов, ${m} минут. Заполни все ответы и отправь один раз.`, lvSend: 'Отправить ответы финала', lvSent: 'Ответы финала приняты! Итоги скоро объявят.', lvOver: 'Финал завершён.', lvRes: 'Итоги живого финала', lvOf: (c, n) => `${c} / ${n}`,
    err: {
      name: 'Выбери своё имя из списка.', badname: 'В имени недопустимое слово.', badwish: 'В пожелании недопустимое слово. Напиши, пожалуйста, иначе.',
      wish: 'Напиши пожелание (не меньше 3 букв).', full: 'В этом классе больше нет мест. Обратитесь к администратору.', exists: 'В этом классе уже есть такое имя. Если это ты — введи код входа ниже.',
      code: 'Неверный код.', pin: 'Неверный PIN-код. Обратитесь к администратору за новым кодом.', pinlock: 'Слишком много неверных попыток. Попробуй через 15 минут или обратитесь к администратору за новым кодом.', final: 'Конкурс завершён.', net: 'Проблема с интернетом. Попробуй ещё раз.', cls: 'Выбери класс.', already: 'Сегодня ты уже ответил(а).',
      closed: 'Задание закрыто.', notfinalist: 'Ты не финалист.', late: 'Время вышло — ответ не принят.', notopen: 'Сначала открой задание.', paused: 'Задания временно приостановлены.', empty: 'Напиши ответ.', auth: 'Нужно войти заново.', nodb: 'Сайт ещё настраивается. Зайди чуть позже.', server: 'Ошибка сервера. Попробуй чуть позже.',
    },
  },
};
const CLASSES = ['7-A', '8-A', '9-A', '10-A', '11-A', '7-B', '8-B', '9-B', '10-B', '11-B'];
const GRADE_COL = { 7: ['#ffb3aa', '#e2574c', '#7a1712'], 8: ['#fff2bf', '#f0c35a', '#8a5c12'], 9: ['#b8f3f7', '#2bb3c0', '#0d4f5a'], 10: ['#c5d6ff', '#3f6fd1', '#132c6e'], 11: ['#f1d9ff', '#a66ad9', '#4a1f70'] };

// ---------- Holat ----------
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('arca:' + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('arca:' + k, JSON.stringify(v)); } catch { /* yo'q */ } },
  del(k) { try { localStorage.removeItem('arca:' + k); } catch { /* yo'q */ } },
};
let me = store.get('me');            // {id, tok, code, cls, name}
let L = (me && me.cls.endsWith('-B')) ? 'ru' : (store.get('lang') || 'uz');
let theme = store.get('theme') || 'night';
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const b = document.getElementById('themeBtn');
  if (b) { b.innerHTML = theme === 'day' ? MOON : SUN; b.setAttribute('aria-label', theme === 'day' ? (L === 'ru' ? 'Ночной режим' : 'Tungi rejim') : (L === 'ru' ? 'Дневной режим' : 'Kunduzgi rejim')); }
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = theme === 'day' ? '#c6dbee' : '#0a1633';
  const lg = document.getElementById('logo');
  if (lg && !(S && S.look && S.look.logoSite)) lg.src = theme === 'day' ? '/logo.png' : '/logo-light.png';
}
let S = null;                         // /state javobi
let P = null;                         // /puzzle javobi
let slots = null, treeSvg = null;
const dropSet = new Map(); let dropT = 0; const riseSet = new Set();
let view = 'arca', rTab = 'cls', fDay = 0, welcome = null, skew = 0, dropMine = false;
const t = () => T[L];
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function api(a, body, q = {}) {
  const qs = new URLSearchParams({ a, ...q }).toString();
  let r;
  try {
    r = await fetch('/api?' + qs, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  } catch { throw new Error('net'); }
  const j = await r.json().catch(() => ({ error: 'server' }));
  if (!r.ok) {
    if (j.error === 'auth' && me) { store.del('me'); me = null; }
    throw new Error(j.error || 'server');
  }
  return j;
}
const contact = () => (S && S.look && S.look.contact && S.look.contact[L]) || '';
// @username → bosiladigan Telegram havolasi (matn avval xavfsiz qilinadi)
const tgLink = (txt) => esc(txt).replace(/(?:https?:\/\/)?t\.me\/([A-Za-z0-9_]{5,32})|@([A-Za-z0-9_]{5,32})/g, (m, a, b) => `<a href="https://t.me/${a || b}" target="_blank" rel="noopener">@${a || b}</a>`);
const errText = (e) => {
  const m = t().err[e.message] || t().err.server;
  return (e.message === 'pin' || e.message === 'pinlock') && contact() ? m + ' ' + contact() : m;
};
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 3200); }

async function loadState() {
  S = await api('state', null, me ? { id: me.id, tok: me.tok } : {});
  skew = S.now - Date.now();
  if (me && !S.me) { store.del('me'); me = null; }
  markNew();
  applyLook();
}
// Yangi qo'shilgan o'yinchoqlar (shu qurilmada hali ko'rilmagan) tepadan sekin tushadi
function markNew() {
  const seen = Number(store.get('seenT')) || 0;
  const withW = S.orn.filter((o) => o.w);
  const maxT = Math.max(0, ...withW.map((o) => o.t || 0));
  if (seen) {
    const fresh = withW.filter((o) => o.t > seen).sort((a, b) => a.t - b.t).slice(-12);
    fresh.forEach((o, k) => dropSet.set(o.n + '|' + o.c + '|' + o.t, +(0.4 + k * 0.9).toFixed(1)));
    if (fresh.length) { clearTimeout(dropT); dropT = setTimeout(() => dropSet.clear(), 4000 + fresh.length * 900); }
  }
  if (maxT > seen) store.set('seenT', maxT);
  // Yangi sinf yetakchilari tepaga sekin ko'tariladi (shu qurilmada avval ko'rilmagan bo'lsa)
  const leads = S.orn.filter((o) => o.L).map((o) => o.n + '|' + o.c);
  const old = store.get('leads');
  if (Array.isArray(old)) { leads.forEach((k) => { if (!old.includes(k)) riseSet.add(k); }); if (riseSet.size) setTimeout(() => riseSet.clear(), 6000); }
  store.set('leads', leads);
}
let LV = null;
async function loadPuzzle() {
  P = me ? await api('puzzle', null, { id: me.id, tok: me.tok }) : null;
  LV = me && S && S.me && S.me.finalist ? await api('live', null, { id: me.id, tok: me.tok, v: 2 }).catch(() => null) : null;
}

function applyLook() {
  const lk = S.look || {};
  const r = document.documentElement.style;
  if (lk.gold) { r.setProperty('--gold', lk.gold); r.setProperty('--gold-d', shade(lk.gold, -0.28)); }
  // Firuza va fon ranglari faqat tungi rejimda admin sozlamasidan olinadi
  ['--teal', '--bg', '--bg2', '--card'].forEach((k) => r.removeProperty(k));
  if (theme !== 'day') {
    if (lk.teal) r.setProperty('--teal', lk.teal);
    if (lk.bg) { r.setProperty('--bg', lk.bg); r.setProperty('--bg2', shade(lk.bg, -0.35)); r.setProperty('--card', shade(lk.bg, 0.12)); }
  }
  const title = (lk.title && lk.title[L]) || 'Mirzo Uluğbek arçasi';
  $('#title').textContent = title; document.title = title;
  $('#logo').src = lk.logoSite ? '/api?a=logo&s=site&v=' + lk.logoSite : (theme === 'day' ? '/logo.png' : '/logo-light.png');
  const n = lk.notice && lk.notice[L];
  $('#notice').hidden = !n; $('#notice').textContent = n || '';
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k);
  return '#' + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, '0')).join('');
}

function chrome() {
  document.documentElement.lang = L;
  $('#langBtn').textContent = t().lang;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t()[el.dataset.t]; });
  document.querySelectorAll('.nav a').forEach((a) => a.setAttribute('aria-current', a.dataset.v === view ? 'page' : 'false'));
  const dl = $('#dayline');
  if (!S) dl.textContent = '';
  else if (S.final || S.day > S.days) dl.textContent = t().after;
  else if (S.day < 1) dl.textContent = t().before;
  else dl.textContent = t().dayLine(S.day);
  const chip = $('#meChip');
  if (me && S && S.me) { chip.hidden = false; chip.innerHTML = `${esc(S.me.name.split(' ')[0])}<br><b>${esc(S.me.cls)}</b>`; } else chip.hidden = true;
}

// ---------- Osmon: 2027 yulduz turkumi ----------
const STAR_PTS = [[45, 22], [91, 22], [45, 78], [91, 78], [130, 22], [176, 22], [176, 78], [130, 78], [215, 22], [261, 22], [215, 78], [261, 78], [300, 22], [346, 22], [318, 78]];
function skyHtml() {
  const st = S.stars.concat([{ d: 15, lit: S.final, done: S.final, today: false }]);
  const litNow = st.map((x, i) => (x.lit ? i : -1)).filter((i) => i >= 0);
  const seen = store.get('lit') || [];
  const newLit = litNow.filter((i) => !seen.includes(i));
  if (newLit.length) store.set('lit', litNow);
  const line = (a, b) => `<line x1="${STAR_PTS[a][0]}" y1="${STAR_PTS[a][1]}" x2="${STAR_PTS[b][0]}" y2="${STAR_PTS[b][1]}" style="stroke:${st[a].lit && st[b].lit ? 'var(--gold)' : 'var(--dash)'}" stroke-width="${st[a].lit && st[b].lit ? 1.5 : 1}" ${st[a].lit && st[b].lit ? '' : 'stroke-dasharray="2 4"'}/>`;
  const links = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [7, 4], [8, 9], [9, 10], [10, 11], [12, 13], [13, 14]].map(([a, b]) => line(a, b)).join('');
  const dots = st.map((s, i) => {
    const [x, y] = STAR_PTS[i];
    if (s.lit) return `<g class="star${newLit.includes(i) ? ' flash' : ''}" style="animation-delay:${(-i * 0.4).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="11" style="fill:var(--starc)" opacity=".25"/><circle cx="${x}" cy="${y}" r="5" style="fill:var(--starc)"/></g>`;
    if (s.today) return `<circle class="pulse" cx="${x}" cy="${y}" r="9" fill="none" style="stroke:var(--teal)" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="3.5" style="fill:var(--teal)"/>`;
    if (s.done) return `<circle cx="${x}" cy="${y}" r="3" style="fill:var(--dashdone)"/>`;
    return `<circle cx="${x}" cy="${y}" r="3" style="fill:var(--dash)"/>`;
  }).join('');
  const bg = [[20, 10], [110, 6], [200, 4], [372, 14], [290, 104], [12, 96], [370, 92], [160, 110], [240, 50], [100, 50], [330, 70], [60, 104], [250, 8]].map(([x, y], i) => `<circle class="tw" style="animation-delay:${(-i * 0.7).toFixed(1)}s" cx="${x}" cy="${y}" r="1.1" fill="#fff"/>`).join('');
  const lit = st.filter((s) => s.lit).length;
  let cap = t().sky(lit);
  if (S.day >= 1 && S.day <= S.days && !S.final) cap += t().skyToday(S.answeredToday);
  return `<div class="sky"><svg viewBox="0 0 390 112" role="img" aria-label="2027">${bg}${links}${dots}</svg>
    <p>${cap}</p><p style="font-size:12px;color:var(--muted2)">${esc(t().skyRule(S.threshold))}</p></div>`;
}

// ---------- Archa ----------
async function treeAssets() {
  if (!treeSvg) {
    const [a, b] = await Promise.all([fetch('/tree.svg').then((r) => r.text()), fetch('/slots.json').then((r) => r.json())]);
    treeSvg = a; slots = b;
  }
}
function ornamentsSvg() {
  const myKey = S.me ? S.me.name + '|' + S.me.cls : null;
  const used = S.orn.map((o, i) => {
    let [x, y] = ornPos(i);
    if (o.L) [x, y] = TOP_ZONE[o.L - 1];
    return { o, i, x, y };
  });
  let defs = '';
  for (const g of [7, 8, 9, 10, 11]) {
    const c = GRADE_COL[g];
    defs += `<radialGradient id="og${g}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset=".38" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`;
  }
  const parts = used.filter(({ o }) => o.w).map(({ o, i, x, y }) => ornG(o, i, x, y, myKey)).join('');
  return { defs, parts };
}
// Yulduz zonasi: tepadagi 10 joy (1-o'rin eng tepada). Oddiy sharlar bu hududga osilmaydi.
const TOP_ZONE = [[150, 60], [141, 77], [159, 77], [132, 95], [150, 95], [168, 95], [124, 114], [141, 114], [159, 114], [176, 114]];
let regSlots = null;
function ornPos(i) {
  if (!regSlots) regSlots = slots.filter((p) => p[1] >= 124);
  const sl = regSlots;
  if (i < sl.length) return sl[i];
  const k = i - sl.length; const s = sl[(k * 37) % sl.length]; return [s[0] + (k % 2 ? 5 : -5), s[1] + 5];
}
function ornG(o, i, x, y, myKey) {
  {
    const g = Number(o.c.split('-')[0]);
    const r = o.L ? 5.6 - (o.L > 3 ? 0.6 : 0) : 3.3 + Math.min(o.s, 14) * 0.14;
    const B = o.c.endsWith('-B');
    const mine = myKey === o.n + '|' + o.c;
    const cap = o.g > 0 ? '#ffd76a' : '#c9a24a';
    const dur = (2.4 + ((i * 37) % 17) / 10).toFixed(2), del = (-((i * 53) % 29) / 10).toFixed(1);
    const rise = o.L && riseSet.has(o.n + '|' + o.c);
    const dk = rise ? null : dropSet.get(o.n + '|' + o.c + '|' + o.t);
    const drop = (mine && dropMine) || dk != null ? ' drop' : '';
    const dd = mine && dropMine ? 0.2 : (dk || 0);
    const crown = o.L ? `<path d="M${(x - 2.6).toFixed(1)} ${(y - r - 3).toFixed(1)} l.6 -2.6 1.1 1.4 .9 -2 .9 2 1.1 -1.4 .6 2.6 z" fill="#ffd76a" stroke="#a87a17" stroke-width=".25"/>` : '';
    return `<g class="o${drop}${rise ? ' rise' : ''}${o.L ? ' lead' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(o.n)}, ${esc(o.c)}" style="--d:${dur}s;--fy:${(-(y + 40)).toFixed(0)}px;--dd:${dd}s${drop || rise ? '' : `;animation-delay:${del}s`}">
      <line x1="${x}" y1="${(y - r - 4).toFixed(1)}" x2="${x}" y2="${(y - r).toFixed(1)}" stroke="#d9c38a" stroke-width=".5"/>
      <rect x="${(x - 1.6).toFixed(1)}" y="${(y - r - 1.6).toFixed(1)}" width="3.2" height="2.2" rx=".6" fill="${cap}"/>${crown}
      <circle cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="url(#og${g})"/>
      ${B ? `<ellipse cx="${x}" cy="${y}" rx="${(r * 0.97).toFixed(2)}" ry="${(r * 0.24).toFixed(2)}" fill="#fff" opacity=".7"/>` : ''}
      <ellipse cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.4).toFixed(1)}" rx="${(r * 0.28).toFixed(1)}" ry="${(r * 0.18).toFixed(1)}" fill="#fff" opacity=".7"/>
      ${o.k >= 5 ? `<circle cx="${x}" cy="${y}" r="${(r + 1.6).toFixed(1)}" fill="none" stroke="#ffe08a" stroke-width=".6" opacity=".8"/>` : ''}
      ${mine ? `<circle class="pulse" cx="${x}" cy="${y}" r="${(r + 3).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1"/>` : ''}
      <text x="${x}" y="${(y + r + 3.4).toFixed(1)}" text-anchor="middle" font-size="2.9" font-family="Nunito, sans-serif" font-weight="800" fill="#fff6dc" stroke="#0a1633" stroke-width=".7" paint-order="stroke" class="nm">${esc(o.n.split(' ')[0])}</text>
    </g>`;
  }
}
function mountTree(box, holder) {
  holder.innerHTML = treeSvg;
  const base = holder.querySelector('svg');
  base.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  base.style.pointerEvents = 'none';
  // Harakatlanadigan qatlam: o'yinchoqlar, chiroqlar, yulduz nuri — alohida SVG (asosiy archa qayta chizilmaydi)
  const bulbs = [...base.querySelectorAll('circle[fill="url(#glw)"]')].filter((c) => c.getAttribute('r') === '6');
  bulbs.forEach((c) => { c.style.display = 'none'; });
  const tg = base.querySelector('#topglow'); if (tg) tg.style.display = 'none';
  const { defs, parts } = ornamentsSvg();
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 300 360');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.setAttribute('class', 'ov');
  svg.innerHTML = `<defs><radialGradient id="glw2"><stop offset="0" stop-color="#ffd76a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>${defs}</defs>
    <circle class="topglow${S.final ? ' lit' : ''}" cx="150" cy="30" r="${S.final ? 40 : 26}" fill="url(#glw2)"/>
    <g class="bulbs">${bulbs.map((c, i) => `<circle class="bl" style="animation-delay:${(-(i * 0.37) % 2.4).toFixed(2)}s" cx="${c.getAttribute('cx')}" cy="${c.getAttribute('cy')}" r="6" fill="url(#glw2)"/>`).join('')}</g>
    <g id="orn">${parts}</g>`;
  holder.appendChild(svg);
  const both = [base, svg];
  // Kattalashtirish / surish
  let vb = { x: 0, y: 0, w: 300, h: 360 };
  const set = () => {
    both.forEach((el) => el.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`));
    svg.classList.toggle('far', vb.w > 200);
  };
  const clamp = () => {
    vb.w = Math.max(60, Math.min(300, vb.w)); vb.h = vb.w * 1.2;
    vb.x = Math.max(0, Math.min(300 - vb.w, vb.x)); vb.y = Math.max(0, Math.min(360 - vb.h, vb.y));
  };
  const zoomAt = (k, cx = 150, cy = 180) => {
    const nw = Math.max(60, Math.min(300, vb.w / k)); const f = nw / vb.w;
    vb.x = cx - (cx - vb.x) * f; vb.y = cy - (cy - vb.y) * f; vb.w = nw; clamp(); set();
  };
  const toSvg = (cx, cy) => { const r = svg.getBoundingClientRect(); const s = Math.max(vb.w / r.width, vb.h / r.height); const ox = (r.width - vb.w / s) / 2, oy = (r.height - vb.h / s) / 2; return [vb.x + (cx - r.left - ox) * s, vb.y + (cy - r.top - oy) * s]; };
  set();
  box.querySelector('.zin').onclick = () => zoomAt(1.6, vb.x + vb.w / 2, vb.y + vb.h / 2);
  box.querySelector('.zout').onclick = () => zoomAt(1 / 1.6, vb.x + vb.w / 2, vb.y + vb.h / 2);
  svg.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = toSvg(e.clientX, e.clientY); zoomAt(e.deltaY < 0 ? 1.25 : 0.8, x, y); }, { passive: false });
  svg.addEventListener('dblclick', (e) => { const [x, y] = toSvg(e.clientX, e.clientY); zoomAt(vb.w > 120 ? 2.2 : 1 / 2.2, x, y); });
  const pts = new Map(); let last = null, moved = 0, downT = null;
  svg.addEventListener('pointerdown', (e) => { downT = (e.target.closest && e.target.closest('.o')) || document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.o') || null; pts.set(e.pointerId, [e.clientX, e.clientY]); last = null; moved = 0; try { svg.setPointerCapture(e.pointerId); } catch { /* yo'q */ } });
  svg.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    const r = svg.getBoundingClientRect(); const s = Math.max(vb.w / r.width, vb.h / r.height);
    if (pts.size === 1) {
      const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; moved += Math.abs(dx) + Math.abs(dy);
      vb.x -= dx * s; vb.y -= dy * s; clamp(); set();
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); moved += 10;
      if (last) { const [x, y] = toSvg((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); zoomAt(d / last, x, y); }
      last = d;
    }
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) last = null; };
  svg.addEventListener('pointerup', (e) => {
    const target = (e.target.closest && e.target.closest('.o')) || downT;
    up(e);
    if (moved < 8 && target) showOrn(Number(target.dataset.i));
    else hidePop();
  });
  svg.addEventListener('pointercancel', up);
  svg.addEventListener('keydown', (e) => { const g = e.target.closest('.o'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showOrn(Number(g.dataset.i)); } });
}
function showOrn(i) {
  const o = S.orn[i]; if (!o) return;
  const g = document.querySelector(`#orn .o[data-i="${i}"]`);
  if (g) { g.classList.remove('bounce'); void g.getBoundingClientRect(); g.classList.add('bounce'); }
  const pop = $('#pop');
  pop.innerHTML = `<button class="x" type="button" aria-label="Yopish">×</button>
    <div class="h">${esc(o.n)} · <span>${esc(o.c)}</span></div>
    ${o.L ? `<div class="ld">${esc(t().leadOf(o.c))}</div>` : ''}
    ${o.w ? `<div class="w">«${esc(o.w)}»</div>` : ''}
    <div class="s">${esc(t().pts(o.p, o.s))}${o.g ? ' · ★ ' + o.g : ''}</div>`;
  pop.hidden = false;
  pop.querySelector('.x').onclick = () => hidePop();
  // Mockupdagidek: tilak pufakchasi sharning yonida chiqadi, shar halqa bilan belgilanadi
  const c = g && g.querySelector('circle');
  document.querySelectorAll('.selring').forEach((n) => n.remove());
  if (c && g.getBoundingClientRect().width) {
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('class', 'selring'); ring.setAttribute('cx', c.getAttribute('cx')); ring.setAttribute('cy', c.getAttribute('cy'));
    ring.setAttribute('r', (Number(c.getAttribute('r')) + 2.2).toFixed(1));
    g.parentNode.appendChild(ring);
    const rr = c.getBoundingClientRect();
    pop.classList.add('bub');
    const pw = pop.offsetWidth, ph = pop.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    let left = rr.right + 12, side = 'l';
    if (left + pw > vw - 8) { left = rr.left - 12 - pw; side = 'r'; }
    if (left < 8) { left = Math.max(8, Math.min(vw - pw - 8, rr.left + rr.width / 2 - pw / 2)); side = 'n'; }
    let top = side === 'n' ? (rr.top - ph - 14 > 70 ? rr.top - ph - 14 : rr.bottom + 14) : rr.top + rr.height / 2 - ph / 2;
    top = Math.max(70, Math.min(vh - ph - 90, top));
    pop.style.left = left + 'px'; pop.style.top = top + 'px'; pop.dataset.side = side;
  } else { pop.classList.remove('bub'); pop.style.left = pop.style.top = ''; }
}
function hidePop() {
  const pop = $('#pop'); if (pop) pop.hidden = true;
  document.querySelectorAll('.selring').forEach((n) => n.remove());
}

// ---------- Ko'rinishlar ----------
function vArca() {
  const lead = S.classes[0] && S.classes[0].avg > 0 ? S.classes[0].c : '—';
  let fin = '';
  if (S.final) {
    const w = S.classes[0];
    fin = `<section class="final"><h3>${esc(t().finalT)}</h3>
      <p class="small" style="margin-top:8px">${esc(t().winCls)}</p><div class="win">${esc(w.c)}</div><p class="small">${esc(w.t)} · ${w.avg} ${esc(t().ball)}</p>
      <p class="small" style="margin-top:12px">${esc(t().winners)}</p>
      <ol>${S.top.slice(0, 3).map((p) => `<li><b>${esc(p.n)}</b> · ${esc(p.c)} · ${p.p} ${esc(t().ball)}</li>`).join('')}</ol></section>`;
  }
  if (S.live && S.live.published && S.live.results && S.live.results.length) {
    fin += `<section class="final"><h3>★ ${esc(t().lvRes)}</h3><ol>${S.live.results.slice(0, 10).map((r) => `<li><b>${esc(r.n)}</b> · ${esc(r.c)} · ${esc(t().lvOf(r.correct, 5))}</li>`).join('')}</ol></section>`;
  } else if (S.me && S.me.finalist && !S.final) {
    fin += `<section class="final"><h3>★ ${esc(t().lvT)}</h3><p style="margin:6px 0 0">${esc(t().lvYou)}</p><a class="cta" href="#jumboq" style="margin-top:12px">${esc(t().lvT)}</a></section>`;
  }
  let cta;
  if (!me) cta = `<a class="cta" href="#men">${esc(t().ctaJoin)}</a>`;
  else if (S.final || S.day > S.days) cta = `<a class="cta" href="#reyting">${esc(t().navReyting)}</a>`;
  else cta = `<a class="cta" href="#jumboq">${esc(t().cta)} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`;
  const legend = [7, 8, 9, 10, 11].map((g) => `<span><i style="background:${GRADE_COL[g][1]}"></i>${g}</span>`).join('') + `<span>${esc(t().legend)}</span><span>${esc(t().hint)}</span>`;
  return `${fin}${skyHtml()}
    <div class="treebox" id="treebox"><div class="spin">…</div>
      <div class="zoom"><button class="zin" type="button" aria-label="+">+</button><button class="zout" type="button" aria-label="−">−</button></div>
    </div>
    <div class="legend">${legend}</div>
    <div class="stats"><span>${t().hung(S.orn.filter((o) => o.w).length)}</span><span>${t().lead(esc(lead))}</span></div>
    <div class="band" style="margin-top:14px">${cta}</div>`;
}
async function afterArca() {
  await treeAssets();
  const box = $('#treebox'); if (!box) return;
  box.querySelector('.spin').remove();
  const holder = document.createElement('div'); holder.style.cssText = 'position:absolute;inset:0';
  box.prepend(holder);
  mountTree(box, holder);
}

function vJoin() {
  return `<div class="band"><h2>${esc(t().joinT)}</h2><p style="margin:10px 0 0">${esc(t().joinLead)}</p></div>
  <form class="form" id="joinF" novalidate>
    <span class="l">${esc(t().clsL)}</span>
    <div class="clsgrid" role="group">${CLASSES.map((c) => `<button type="button" data-c="${c}" aria-pressed="false">${c}</button>`).join('')}</div>
    <div class="row2"><span>${esc(t().aHint)}</span><span>${esc(t().bHint)}</span></div>
    <label class="l" for="nm">${esc(t().pickL)}</label>
    <select class="in" id="nm" disabled><option value="">${esc(t().pickCls)}</option></select>
    <label class="l" for="pin">${esc(t().pinL)}</label>
    <input class="in big" id="pin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="${esc(t().pinPh)}" style="letter-spacing:6px;max-width:200px">
    <div id="wishBox">
      <label class="l" for="ws">${esc(t().wishL)}</label>
      <textarea class="in" id="ws" rows="3" maxlength="80" placeholder="${esc(t().wishPh)}" style="margin-top:12px;width:100%"></textarea>
      <div class="row2" style="margin-top:8px"><span>${esc(t().wishNote)}</span><span id="wc">0 / 80</span></div>
      <p class="small" style="margin-top:8px">${esc(t().warn)}</p>
    </div>
    <p id="backT" class="ok" hidden>${esc(t().backT)}</p>
    <div id="jerr" class="err" hidden></div>
    <button class="cta" type="submit" id="jbtn">${esc(t().hang)}</button>
    ${contact() ? `<p class="small center">${esc(t().helpT)} ${tgLink(contact())}</p>` : ''}
  </form>`;
}
function bindJoin() {
  let cls = null, list = [];
  const sel = $('#nm'), ws = $('#ws'), er = $('#jerr');
  const sync = () => {
    const it = list.find((x) => x.full === sel.value);
    const back = !!(it && it.joined);
    $('#wishBox').hidden = back; $('#backT').hidden = !back;
    $('#jbtn').textContent = back ? t().enter : t().hang;
  };
  document.querySelectorAll('.clsgrid button').forEach((b) => b.addEventListener('click', async () => {
    cls = b.dataset.c;
    document.querySelectorAll('.clsgrid button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    sel.disabled = true; sel.innerHTML = '<option>…</option>';
    try {
      const r = await api('roster', null, { cls });
      list = r.list;
      sel.innerHTML = `<option value="">${esc(t().pickPh)}</option>` + list.map((x) => `<option value="${esc(x.full)}">${esc(x.label)}${x.joined ? ' ' + esc(t().joinedMark) : ''}</option>`).join('');
      sel.disabled = false;
    } catch (err) { er.textContent = errText(err); er.hidden = false; }
    sync();
  }));
  sel.addEventListener('change', sync);
  ws.addEventListener('input', () => { $('#wc').textContent = `${ws.value.length} / 80`; });
  $('#pin').addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });
  $('#joinF').addEventListener('submit', async (e) => {
    e.preventDefault();
    er.hidden = true;
    if (!cls) { er.textContent = t().err.cls; er.hidden = false; return; }
    if (!sel.value) { er.textContent = t().err.name; er.hidden = false; return; }
    const btn = $('#jbtn'); btn.disabled = true;
    try {
      const r = await api('register', { cls, full: sel.value, pin: $('#pin').value, wish: ws.value });
      me = r; store.set('me', r);
      L = r.cls.endsWith('-B') ? 'ru' : 'uz';
      welcome = r.back ? 'back' : null;
      await loadState(); await loadPuzzle();
      if (r.back) go('men');
      else { dropMine = true; go('arca'); toast(t().welcome); setTimeout(() => { dropMine = false; }, 2500); }
    } catch (err) { er.innerHTML = tgLink(errText(err)); er.hidden = false; btn.disabled = false; }
  });
}

function countdown(target) {
  const ms = Math.max(0, target - (Date.now() + skew));
  const d = Math.floor(ms / 86400000), h = Math.floor(ms / 3600000) % 24, m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  const p = (n) => String(n).padStart(2, '0');
  if (!d && !h) return `${p(m)}:${p(s)}`;
  return (d ? `${d} ${t().kun} ` : '') + `${p(h)}:${p(m)}:${p(s)}`;
}
const ASTRO = '<svg class="astro" viewBox="0 0 86 86" aria-hidden="true"><circle cx="43" cy="43" r="40" fill="none" stroke="#1f4ea8" stroke-width="3"/><path d="M43 3v80M3 43h80" stroke="#1f4ea8" stroke-width="1.5"/><path d="M43 43 72 14" stroke="#1f4ea8" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="43" r="22" fill="none" stroke="#1f4ea8" stroke-width="1.5" stroke-dasharray="3 3"/></svg>';

function liveHtml() {
  if (!LV || !LV.finalist) return '';
  const x = t();
  const fmt = (ms) => { const d = new Date(ms + 5 * 3600000); return `${d.getUTCDate()}-${L === 'ru' ? 'декабря' : 'dekabr'} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };
  const now = Date.now() + skew;
  let body;
  const tb = LV.published ? null : LV.tie;
  if (tb) {
    const cd = (to) => `<b class="count" style="font-size:24px;color:var(--gold)" data-cd="${to}">${countdown(to)}</b>`;
    body = `<h3 style="margin-top:4px">${esc(x.tbT)}</h3><p class="small">${esc(x.tbP)}</p>`;
    if (tb.submitted) body += `<div class="ok">${esc(x.tbSent)}</div>`;
    else if (tb.q) body += `<p class="center" style="margin:0 0 10px">${esc(x.left)} ${cd(tb.end)}</p><form id="tbF" novalidate style="display:flex;flex-direction:column;gap:12px"><div class="qcard" style="margin:0"><p class="qtext" style="font-size:17px">${esc(tb.q)}</p><input class="in" id="tbI" maxlength="60" autocomplete="off" style="margin-top:10px;color:var(--fg)"></div><div id="terr" class="err" hidden></div><button class="cta" type="submit">${esc(x.tbSend)}</button></form>`;
    else if (now < tb.at) body += `<p class="center" style="margin:0">${esc(x.tbSoon)} ${cd(tb.at)}</p>`;
    else body += `<p style="margin:0">${esc(x.tbOver)}</p>`;
  } else if (LV.submitted) body = `<div class="ok">${esc(x.lvSent)}</div>`;
  else if (now < LV.at) body = `<p style="margin:0">${esc(x.lvWhen(fmt(LV.at)))}</p><p class="small" style="margin-top:8px">${esc(x.lvStarts)} <b class="count" style="font-size:18px" data-cd="${LV.at}">${countdown(LV.at)}</b></p>`;
  else if (LV.canStart) body = `<p style="margin:0">${esc(x.lvGo(LV.n, LV.dur))}</p><div id="serr" class="err" hidden></div><button class="cta" type="button" id="lvGo" style="margin-top:12px">${esc(x.lvGoB)}</button><p class="small" style="margin-top:8px">${esc(x.lvGoT(fmt(LV.lateEnd).slice(-5)))}</p>`;
  else if (now >= LV.end || !LV.qs) body = `<p style="margin:0">${esc(x.lvOver)}</p>`;
  else body = `<p class="center" style="margin:0">${esc(x.lvLeft)} <b class="count" style="font-size:24px;color:var(--gold)" data-cd="${LV.end}">${countdown(LV.end)}</b></p>
      <p class="small">${esc(x.lvRule(LV.qs.length, LV.dur))}</p>
      <form id="lvF" novalidate style="display:flex;flex-direction:column;gap:12px">${LV.qs.map((q, i) => `<div class="qcard" style="margin:0"><span class="tag">${i + 1}</span><p class="qtext" style="font-size:17px">${esc(q)}</p>
        <input class="in" data-lq="${i}" maxlength="60" autocomplete="off" style="margin-top:10px;color:var(--fg)"></div>`).join('')}
        <div id="lerr" class="err" hidden></div><button class="cta" type="submit">${esc(x.lvSend)}</button></form>`;
  return `<section class="final" style="text-align:left"><h3>★ ${esc(x.lvT)}</h3><p style="margin:6px 0 10px;font-weight:700">${esc(x.lvYou)}</p>${body}</section>`;
}

function vJumboq() {
  if (!me) return `<div class="band"><h2>${esc(t().qT)}</h2></div><div class="box"><p>${esc(t().needJoin)}</p></div><div class="band" style="margin-top:14px"><a class="cta" href="#men">${esc(t().ctaJoin)}</a></div>`;
  const x = t();
  let h = liveHtml();
  const streak = S.me && S.me.streak >= 2 ? `<span class="streak"><svg width="14" height="14" viewBox="0 0 24 24" fill="#ffb347" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>${esc(x.streak(S.me.streak))}</span>` : '';
  if (P.day < 1) {
    h += `<div class="band"><h2>${esc(x.qT)}</h2></div><div class="box center"><p>${esc(x.beforeT)}</p><p class="small" style="margin-top:10px">${esc(x.startsIn)}</p><div class="count" data-cd="${P.opensAt}">${countdown(P.opensAt)}</div></div>`;
  } else if (P.today) {
    const tt = P.today;
    const hh = (ms) => { const d = new Date(ms + 5 * 3600000); return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0'); };
    h += `<div class="band" style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px"><p class="meta" style="margin:0">${esc(x.day(tt.day))} · ${esc(x.dateOf(tt.day))} · <b>${esc(x.forCls(me.cls))}</b></p>${streak}</div>
      <div class="band"><h2 style="margin-top:6px">${esc(x.qT)}</h2></div>`;
    const card = (q) => `<div class="qcard">${ASTRO}<span class="tag">${esc(tt.cat)}</span>${q ? `<p class="qtext">${esc(q)}</p>` : ''}<p class="qhint">${esc(tt.hint)}</p></div>`;
    if (P.paused) h += card(null) + `<div class="box"><p>${esc(x.paused)}</p></div>`;
    else if (tt.answered) {
      h += card(null) + `<div class="form"><div class="ok"><b>${esc(tt.late ? x.lateT : x.sent)}</b><br>${esc(x.yourAns)} <b>${esc(tt.my)}</b><br><span class="small" style="opacity:.85">${esc(x.sentNote)}</span></div></div>`;
    } else if (tt.expired) {
      h += card(null) + `<div class="box"><p class="res-no">${esc(x.expired)}</p></div>`;
    } else if (!tt.windowOpen && !tt.opened) {
      h += card(null) + `<div class="box"><p>${esc(x.dayClosed(hh(tt.answerUntil)))}</p></div>`;
    } else if (!tt.opened && tt.timerMin) {
      h += card(null) + `<div class="form"><p style="margin:0">${esc(x.openT(tt.timerMin))}</p>
        <label class="pledge"><input type="checkbox" id="pledge"> <span>${esc(x.pledge)}</span></label>
        <div id="aerr" class="err" hidden></div><button class="cta" type="button" id="openQ" disabled>${esc(x.openBtn)}</button>
        <p class="small center">${esc(x.openUntil(hh(tt.answerUntil)))}</p></div>`;
    } else {
      h += card(tt.q) + `<form class="form" id="ansF" novalidate>
        ${tt.deadline ? `<p class="center" style="margin:0">${esc(x.left)} <b class="count" style="font-size:24px;color:var(--gold)" data-cd="${tt.deadline}">${countdown(tt.deadline)}</b></p>` : ''}
        <label class="l" for="an">${esc(x.ansL)}</label>
        <input class="in big" id="an" maxlength="60" autocomplete="off" placeholder="${esc(x.ansPh)}">
        <div id="aerr" class="err" hidden></div>
        <button class="cta" type="submit">${esc(x.send)}</button>
        <p class="small center">${esc(x.rule)}</p>
      </form>`;
    }
  } else {
    h += `<div class="band"><h2>${esc(x.qT)}</h2></div><div class="box"><p>${esc(x.endedT)}</p></div>`;
  }
  if (P.prev) {
    const pv = P.prev;
    let res;
    if (pv.my == null) res = `<span class="res-no">${esc(x.noAns)}</span>`;
    else if (pv.late) res = `<span class="res-no">${esc(x.lateT)}</span>`;
    else if (pv.ok && pv.gold) res = `<span class="res-gold">★ ${esc(x.gold)}</span>`;
    else if (pv.ok) res = `<span class="res-ok">✓ ${esc(x.right)}</span>`;
    else res = `<span class="res-no">${esc(x.wrong)}</span>`;
    h += `<div class="box"><p class="k">${esc(P.today ? x.prevT : x.day(pv.day))} · ${esc(pv.cat)}</p>
      <p style="font-size:15px">${esc(pv.q)}</p>
      <p style="margin-top:8px;color:var(--muted)">${esc(x.correct)} <b style="color:var(--hi)">${esc(pv.ans)}</b></p>
      ${pv.my != null ? `<p style="color:var(--muted)">${esc(x.yourAns)} <b style="color:var(--fg)">${esc(pv.my)}</b></p>` : ''}
      <p style="margin-top:6px">${res}</p>
      <p class="small" style="margin-top:6px">${esc(x.solvedIn(pv.cls, pv.solvedIn))}</p></div>`;
  }
  return h;
}
function bindJumboq() {
  const lf = $('#lvF');
  if (lf) lf.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = lf.querySelector('.cta'); btn.disabled = true;
    const answers = [...lf.querySelectorAll('[data-lq]')].map((i) => i.value.trim());
    try { await api('liveSubmit', { id: me.id, tok: me.tok, answers }); await loadPuzzle(); render(); }
    catch (err) { const er = $('#lerr'); er.textContent = errText(err); er.hidden = false; btn.disabled = false; }
  });
  const sb = $('#lvGo');
  if (sb) sb.addEventListener('click', async () => {
    sb.disabled = true;
    try { await api('liveStart', { id: me.id, tok: me.tok }); await loadPuzzle(); render(); }
    catch (err) { const er = $('#serr'); er.textContent = errText(err); er.hidden = false; sb.disabled = false; }
  });
  const tf = $('#tbF');
  if (tf) tf.addEventListener('submit', async (e) => {
    e.preventDefault();
    const er = $('#terr'), v = $('#tbI').value.trim(); er.hidden = true;
    if (!v) { er.textContent = t().err.empty; er.hidden = false; return; }
    const btn = tf.querySelector('.cta'); btn.disabled = true;
    try { await api('tieSubmit', { id: me.id, tok: me.tok, answer: v }); await loadPuzzle(); render(); }
    catch (err) { er.textContent = errText(err); er.hidden = false; btn.disabled = false; }
  });
  const ob = $('#openQ');
  const pl = $('#pledge'); if (pl && ob) pl.addEventListener('change', () => { ob.disabled = !pl.checked; });
  if (ob) ob.addEventListener('click', async () => {
    ob.disabled = true;
    try { await api('open', { id: me.id, tok: me.tok, pledge: true }); await loadPuzzle(); render(); setTimeout(() => { const i = $('#an'); if (i) i.focus(); }, 50); }
    catch (err) { const er = $('#aerr'); er.textContent = errText(err); er.hidden = false; ob.disabled = false; }
  });
  const f = $('#ansF'); if (!f) return;
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const er = $('#aerr'); er.hidden = true;
    const v = $('#an').value.trim();
    if (!v) { er.textContent = t().err.empty; er.hidden = false; return; }
    const btn = f.querySelector('.cta'); btn.disabled = true;
    try { await api('answer', { id: me.id, tok: me.tok, answer: v }); await loadPuzzle(); await loadState(); render(); }
    catch (err) { er.textContent = errText(err); er.hidden = false; btn.disabled = false; if (err.message === 'already' || err.message === 'late') { await loadPuzzle(); render(); } }
  });
}

function vReyting() {
  const x = t();
  let h = `<div class="band"><h2>${esc(x.rT)}</h2></div>
    <div class="tabs" role="tablist"><button role="tab" data-tab="cls" aria-selected="${rTab === 'cls'}">${esc(x.tCls)}</button><button role="tab" data-tab="pup" aria-selected="${rTab === 'pup'}">${esc(x.tPup)}</button></div>`;
  if (!S.upto) h += `<div class="box"><p>${esc(x.noneYet)}</p>${rTab === 'pup' ? `<p class="small" style="margin:8px 0 0">⚡ ${esc(x.fastSoon)}</p>` : ''}</div>`;
  if (rTab === 'cls') {
    const max = Math.max(1, ...S.classes.map((c) => c.avg));
    const cols = ['var(--gold)', 'var(--teal)', '#5b8def'];
    h += `<p class="small band" style="margin:14px 0 6px">${esc(x.clsNote(S.upto))}</p><div class="rows">` + S.classes.map((c, i) => `
      <div class="crow${S.me && S.me.cls === c.c ? ' mine' : ''}"><span class="n">${i + 1}</span><span class="c">${esc(c.c)}</span>
      <div><div class="t">${esc(c.t)}</div><div class="bar"><i style="width:${Math.round((c.avg / max) * 100)}%;${i < 3 && c.avg > 0 ? `background:${cols[i]}` : ''}"></i></div></div>
      <span class="v">${c.avg.toFixed(1)}</span></div>`).join('') + '</div>';
  } else {
    const medal = ['#f0c35a', '#cfd6e4', '#e0a36a'];
    const fd = Object.keys(S.fast || {}).map(Number);
    if (fd.length) {
      if (!fd.includes(fDay)) fDay = Math.max(...fd);
      const hms = (ms) => new Date(ms + 5 * 3600000).toISOString().slice(11, 19);
      const rows = S.fast[fDay];
      h += `<p class="band l fastT" style="margin:16px 0 0">⚡ ${esc(x.fastT(x.dateOf(fDay)))}</p>`;
      if (fd.length > 1) h += `<div class="fdays">${fd.map((d) => `<button type="button" data-fd="${d}" aria-pressed="${d === fDay}">${d}</button>`).join('')}</div>`;
      h += `<div class="list">${rows.length ? rows.map((p, i) => `<div class="prow${S.me && S.me.name === p.n && S.me.cls === p.c ? ' me' : ''}"><span class="r" style="${i < 3 ? `background:${medal[i]}` : ''}">${i + 1}</span><span class="nm">${esc(p.n)}</span><span class="cl">${esc(p.c)}</span><span class="pt tm">${hms(p.t)}</span></div>`).join('') : `<p class="small" style="color:#5b6480">${esc(x.fastNone)}</p>`}</div>`;
      h += `<p class="band l" style="margin:18px 0 0">${esc(x.allT)}</p>`;
    }
    h += `<div class="list">${S.top.length ? S.top.map((p, i) => `<div class="prow"><span class="r" style="${i < 3 ? `background:${medal[i]}` : ''}">${i + 1}</span><span class="nm">${esc(p.n)}</span><span class="cl">${esc(p.c)}</span><span class="pt">${p.p} ${esc(x.ball)}</span></div>`).join('') : `<p class="small" style="color:#5b6480">—</p>`}</div>`;
    if (S.me) h += `<p class="band small" style="margin-top:10px">${esc(x.myPlace(S.me.place, S.me.total))} · ${S.me.pts} ${esc(x.ball)}</p>`;
  }
  return h;
}
function bindReyting() {
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => { rTab = b.dataset.tab; render(); }));
  document.querySelectorAll('[data-fd]').forEach((b) => b.addEventListener('click', () => { fDay = Number(b.dataset.fd); render(); }));
}

function vMen() {
  if (!me || !S.me) return vJoin();
  const x = t(), m = S.me;
  let h = '';
  if (welcome) h += `<div class="form"><div class="ok"><b style="font-size:18px">${esc(welcome === 'back' ? x.welcomeBack : x.welcome)}</b></div></div>`;
  h += `<div class="band"><h2>${esc(x.menT)}</h2><p class="meta" style="margin-top:8px">${esc(m.name)} · <b>${esc(m.cls)}</b></p></div>
    <div class="grid4"><div class="stat"><b>${m.pts}</b><span>${esc(x.sPts)}</span></div><div class="stat"><b>${m.solved}</b><span>${esc(x.sSolved)}</span></div>
    <div class="stat"><b>${m.gold}</b><span>${esc(x.sGold)}</span></div><div class="stat"><b>${m.best}</b><span>${esc(x.sStreak)}</span></div></div>`;
  if (S.cert) h += `<section class="final"><h3>★ ${esc(x.certT)}</h3><p style="margin:6px 0 0">${esc(x.certP)}</p><a class="cta" href="/sertifikatim.html" style="margin-top:12px">${esc(x.certB)}</a></section>`;
  const hist = (P && P.history) || [];
  h += `<p class="band l" style="margin:16px 0 0">${esc(x.histT)}</p><div class="days">` + Array.from({ length: 14 }, (_, i) => {
    const r = hist[i]; const cls = !r || r.ok == null ? '' : r.ok ? (r.gold ? 'g' : 'y') : 'x';
    return `<span class="${cls}" title="${esc(x.dateOf(i + 1))}">${i + 1}</span>`;
  }).join('') + '</div>';
  h += `<div class="box"><p class="k">${esc(x.myWish)}</p><p>«${esc(m.wish)}»</p>${m.hidden ? `<p class="small">${esc(x.wishHidden)}</p>` : ''}</div>`;
  h += `<div class="box"><p class="small" style="margin:0">${esc(x.otherDev)}</p>${contact() ? `<p class="small" style="margin-top:6px">${esc(x.helpT)} ${tgLink(contact())}</p>` : ''}</div>`;
  h += `<div class="band" style="margin-top:16px"><button class="cta ghost" id="out" type="button">${esc(x.logout)}</button><div id="outQ" class="box" hidden style="margin:10px 0 0"><p>${esc(x.logoutQ)}</p><div style="display:flex;gap:8px;margin-top:10px"><button class="cta" id="outY" type="button">${esc(x.yes)}</button><button class="cta ghost" id="outN" type="button">${esc(x.no)}</button></div></div></div>`;
  return h;
}
function bindMen() {
  if (!me || !S.me) return bindJoin();
  welcome = null;
  $('#out').onclick = () => { $('#outQ').hidden = false; };
  $('#outN').onclick = () => { $('#outQ').hidden = true; };
  $('#outY').onclick = async () => { store.del('me'); me = null; P = null; await loadState(); go('arca'); };
}

// ---------- Effektlar: qor va konfetti ----------
const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fx = { cv: null, ctx: null, flakes: [], bits: [], raf: 0, w: 0, h: 0 };
function fxInit() {
  if (calm || fx.cv) return;
  const cv = document.createElement('canvas'); cv.id = 'fx'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  fx.cv = cv; fx.ctx = cv.getContext('2d');
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    fx.w = window.innerWidth; fx.h = window.innerHeight;
    cv.width = fx.w * dpr; cv.height = fx.h * dpr; fx.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize(); window.addEventListener('resize', resize);
  const n = (navigator.hardwareConcurrency || 4) <= 4 ? 34 : 60;
  for (let i = 0; i < n; i++) fx.flakes.push({ x: Math.random() * fx.w, y: Math.random() * fx.h, r: 0.8 + Math.random() * 2.2, s: 0.3 + Math.random() * 0.8, p: Math.random() * 6.28, a: 0.35 + Math.random() * 0.5 });
  fxLoop();
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(fx.raf); fx.raf = 0; } else if (!fx.raf) fxLoop(); });
}
function fxLoop() {
  const c = fx.ctx; if (!c) return;
  c.clearRect(0, 0, fx.w, fx.h);
  for (const f of fx.flakes) {
    f.y += f.s; f.p += 0.012; f.x += Math.sin(f.p) * 0.35;
    if (f.y > fx.h + 4) { f.y = -4; f.x = Math.random() * fx.w; }
    if (theme === 'day') { c.globalAlpha = 0.25; c.fillStyle = '#5f86b3'; c.beginPath(); c.arc(f.x, f.y, f.r + 0.9, 0, 6.283); c.fill(); }
    c.globalAlpha = theme === 'day' ? 0.95 : f.a; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fill();
  }
  for (let i = fx.bits.length - 1; i >= 0; i--) {
    const b = fx.bits[i];
    b.vy += 0.12; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.rot += b.vr; b.life--;
    if (b.life <= 0 || b.y > fx.h + 20) { fx.bits.splice(i, 1); continue; }
    c.save(); c.globalAlpha = Math.min(1, b.life / 40); c.translate(b.x, b.y); c.rotate(b.rot); c.fillStyle = b.col; c.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); c.restore();
  }
  c.globalAlpha = 1;
  fx.raf = requestAnimationFrame(fxLoop);
}
function confetti() {
  if (calm || !fx.ctx) return;
  const cols = ['#f0c35a', '#2bb3c0', '#e2574c', '#3f6fd1', '#a66ad9', '#ffffff'];
  for (let i = 0; i < 140; i++) {
    const left = i % 2 === 0;
    fx.bits.push({ x: left ? -10 : fx.w + 10, y: fx.h * (0.45 + Math.random() * 0.3), vx: (left ? 1 : -1) * (4 + Math.random() * 7), vy: -(6 + Math.random() * 7), w: 6 + Math.random() * 6, h: 3 + Math.random() * 4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, col: cols[i % cols.length], life: 150 + Math.random() * 60 });
  }
}
// Kecha to'g'ri topgan bo'lsa — bir marta bayram qilamiz
function celebrate() {
  if (!P || !P.prev || !P.prev.ok || !me) return;
  const k = 'cel:' + me.id + ':' + P.prev.day;
  if (store.get(k)) return;
  store.set(k, 1);
  setTimeout(() => { confetti(); toast(P.prev.gold ? t().gold : t().right); }, 600);
}

// ---------- Boshqaruv ----------
const VIEWS = { arca: [vArca, afterArca], jumboq: [vJumboq, bindJumboq], reyting: [vReyting, bindReyting], men: [vMen, bindMen] };
function render() {
  chrome();
  const [v, b] = VIEWS[view];
  $('#view').innerHTML = v();
  $('#pop').hidden = true;
  b && b();
  celebrate();
}
function go(v) { if (location.hash !== '#' + v) location.hash = v; else { view = v; render(); } }
window.addEventListener('scroll', () => { if (!$('#pop').hidden && $('#pop').classList.contains('bub')) hidePop(); }, { passive: true });
window.addEventListener('hashchange', () => { view = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'arca'; if (S) render(); window.scrollTo(0, 0); });
$('#langBtn').addEventListener('click', () => { L = L === 'uz' ? 'ru' : 'uz'; store.set('lang', L); if (S) { applyLook(); render(); } });
$('#meChip').addEventListener('click', () => go('men'));
$('#themeBtn').addEventListener('click', () => { theme = theme === 'day' ? 'night' : 'day'; store.set('theme', theme); applyTheme(); if (S) applyLook(); });
applyTheme();

setInterval(() => {
  document.querySelectorAll('[data-cd]').forEach((el) => {
    const target = Number(el.dataset.cd);
    if (target && target - (Date.now() + skew) <= 0) { el.removeAttribute('data-cd'); refresh(); }
    else if (target) el.textContent = countdown(target);
  });
}, 1000);
// Arça ochiq turganda har 40 soniyada yangi o'yinchoqlarni tekshiradi (kattalashtirish va oyna joyida qoladi)
setInterval(async () => {
  if (document.hidden || view !== 'arca' || !S) return;
  const n0 = S.orn.length;
  try { await loadState(); } catch { return; }
  const g = document.querySelector('#orn');
  if (g && (dropSet.size || S.orn.length !== n0)) g.innerHTML = ornamentsSvg().parts;
}, 40000);
// Qayta chizilganda yozib turilgan javoblar yo'qolmasin
const DRAFTS = '[data-lq], #tbI, #an';
const dKey = (i) => i.id || 'lq' + i.dataset.lq;
function renderKeep() {
  const old = {}, act = document.activeElement && document.activeElement.matches(DRAFTS) ? dKey(document.activeElement) : null;
  document.querySelectorAll(DRAFTS).forEach((i) => { old[dKey(i)] = i.value; });
  render();
  document.querySelectorAll(DRAFTS).forEach((i) => { if (old[dKey(i)]) i.value = old[dKey(i)]; if (dKey(i) === act) i.focus(); });
}
async function refresh() { try { await loadState(); await loadPuzzle(); renderKeep(); } catch { /* keyin */ } }
// Jonli final boshlangach finalçi sahifasi qo'shimcha savol va natijani o'zi tekshirib turadi
const lvSig = (v) => JSON.stringify([v.submitted, v.published, v.tie && [v.tie.at, v.tie.submitted, !!v.tie.q], v.start, v.canStart, !!v.qs]);
let lvBusy = false;
setInterval(async () => {
  if (lvBusy || document.hidden || view !== 'jumboq' || !me || !LV || !LV.finalist || LV.published) return;
  const now = Date.now() + skew;
  if (now < LV.at || now > LV.end + 2 * 3600000) return;
  lvBusy = true;
  try { const v = await api('live', null, { id: me.id, tok: me.tok, v: 2 }); if (lvSig(v) !== lvSig(LV)) { LV = v; if (v.published) await refresh(); else renderKeep(); } }
  catch { /* keyin */ } finally { lvBusy = false; }
}, 4000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });

(async () => {
  view = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'arca';
  $('#view').innerHTML = '<div class="spin">…</div>';
  fxInit();
  try { await loadState(); await loadPuzzle(); render(); }
  catch (e) { $('#view').innerHTML = `<div class="box"><p>${esc(errText(e))}</p></div>`; }
})();
})();
