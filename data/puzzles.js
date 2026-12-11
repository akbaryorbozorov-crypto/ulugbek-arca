// 14 kunlik jumboqlar: 12–25-dekabr, har sinf uchun alohida (7–11).
// Matn oddiy lotinda yozilgan, uz() uni yangi alifboga o'giradi. {…} ichi o'zgarmaydi (inglizcha so'zlar).
// a — qabul qilinadigan javoblar (katta-kichik harf, ö/o', kirill/lotin farqi hisobga olinmaydi).
import { uz } from '../lib/text.js';

const C = {
  mat: ['Matematika', 'Математика'], man: ['Mantiq', 'Логика'], fiz: ['Fizika', 'Физика'],
  ast: ['Astronomiya', 'Астрономия'], tar: ['Tarix', 'История'], eng: ['Ingliz tili', 'Английский язык'],
  geo: ['Geografiya', 'География'], kim: ['Kimyo va biologiya', 'Химия и биология'], ny: ["Yangi yil jumbog'i", 'Новогодняя задача'],
};

// [sinf, savol uz, savol ru, javob turi, [qabul qilinadigan javoblar], ko'rsatiladigan javob uz, ko'rsatiladigan javob ru]
const RAW = [
  ['mat', [
    [7, "Archada 3 qator o'yinchoq bor: birinchi qatorda 5 ta, har keyingi qatorda oldingisidan 4 ta ko'p. Jami nechta o'yinchoq?",
      'На ёлке 3 ряда игрушек: в первом ряду 5, в каждом следующем на 4 больше, чем в предыдущем. Сколько всего игрушек?', 'num', ['27'], '27', '27'],
    [8, "Sovg'a narxi 120 000 so'm edi. Narx avval 20% ga oshdi, keyin 20% ga kamaydi. Endi sovg'a necha so'm turadi?",
      'Подарок стоил 120 000 сумов. Цену сначала повысили на 20%, а потом снизили на 20%. Сколько сумов стоит подарок теперь?', 'num', ['115200'], '115 200', '115 200'],
    [9, "x² − 5x + 6 = 0 tenglama ildizlari kvadratlarining yig'indisini toping.",
      'Найдите сумму квадратов корней уравнения x² − 5x + 6 = 0.', 'num', ['13'], '13', '13'],
    [10, "Arifmetik progressiyada a₁ = 3, d = 4. Dastlabki 20 ta hadning yig'indisini toping.",
      'В арифметической прогрессии a₁ = 3, d = 4. Найдите сумму первых 20 членов.', 'num', ['820'], '820', '820'],
    [11, 'log₂ 2027 sonining butun qismini toping.',
      'Найдите целую часть числа log₂ 2027.', 'num', ['10'], '10', '10'],
  ]],
  ['man', [
    [7, "Sinfda 25 o'quvchi bor. Har biri qolgan har bir sinfdoshi bilan bir martadan qo'l berib ko'rishdi. Jami nechta qo'l berib ko'rishish bo'ldi?",
      'В классе 25 учеников. Каждый пожал руку каждому однокласснику по одному разу. Сколько всего было рукопожатий?', 'num', ['300'], '300', '300'],
    [8, "Ketma-ketlikni davom ettiring: 2, 6, 12, 20, 30, …",
      'Продолжите последовательность: 2, 6, 12, 20, 30, …', 'num', ['42'], '42', '42'],
    [9, "Soat 3:15 ni ko'rsatmoqda. Soat va minut millari orasidagi burchak necha gradus?",
      'Часы показывают 3:15. Сколько градусов составляет угол между часовой и минутной стрелками?', 'num', ['7.5'], '7,5', '7,5'],
    [10, "Qutida 5 ta qizil va 3 ta ko'k shar bor. Qorong'ida qutidan eng kamida nechta shar olinsa, ular orasida ikkala rangdagi shar ham bo'lishi aniq bo'ladi?",
      'В коробке 5 красных и 3 синих шара. Какое наименьшее число шаров нужно вынуть в темноте, чтобы среди них наверняка были шары обоих цветов?', 'num', ['6'], '6', '6'],
    [11, "Uchta quti bor, ularning yorliqlari: «Olma», «Mandarin», «Aralash». Hamma yorliqlar noto'g'ri yopishtirilgan. Faqat bitta qutidan bitta meva olib, qaysi qutida nima borligini aniqlash mumkin. Qaysi yorliqli qutidan olish kerak?",
      'Есть три коробки с надписями «Яблоки», «Мандарины», «Смесь». Все надписи наклеены неправильно. Достав один фрукт из одной коробки, можно узнать содержимое всех коробок. Из коробки с какой надписью нужно доставать?', 'word',
      ['aralash', 'aralash meva', 'smes', 'smeshannye', 'smeshannoe', 'assorti'], 'Aralash', 'Смесь'],
  ]],
  ['fiz', [
    [7, "Massasi 2 kg bo'lgan mandarin qutisi stolga qanday kuch (N) bilan bosadi? (g = 10 N/kg)",
      'С какой силой (Н) давит на стол ящик мандаринов массой 2 кг? (g = 10 Н/кг)', 'num', ['20'], '20 N', '20 Н'],
    [8, "Archadagi 100 ta lampochkaning har birining quvvati 0,5 W. Ular 10 soat yonsa, qancha energiya sarflanadi (kVt·soat)?",
      'На ёлке 100 лампочек мощностью 0,5 Вт каждая. Сколько энергии (кВт·ч) они потратят за 10 часов?', 'num', ['0.5'], '0,5 kVt·soat', '0,5 кВт·ч'],
    [9, "Chana 4 m/s tezlikdan bir tekis sekinlanib, 2 sekundda to'xtadi. Tezlanish moduli necha m/s²?",
      'Санки, равномерно замедляясь, остановились за 2 секунды, двигаясь сначала со скоростью 4 м/с. Чему равен модуль ускорения (м/с²)?', 'num', ['2'], '2 m/s²', '2 м/с²'],
    [10, "20 m balandlikdan erkin tushgan qor bo'lagi yerga qanday tezlik (m/s) bilan uriladi? (g = 10 m/s², havo qarshiligi hisobga olinmaydi)",
      'С какой скоростью (м/с) ударится о землю ком снега, свободно падающий с высоты 20 м? (g = 10 м/с², сопротивлением воздуха пренебречь)', 'num', ['20'], '20 m/s', '20 м/с'],
    [11, "Yorug'lik tezligi 3·10⁸ m/s. Quyosh nuri Yerga taxminan 500 sekundda yetib keladi. Yerdan Quyoshgacha masofa necha million km?",
      'Скорость света 3·10⁸ м/с. Свет Солнца доходит до Земли примерно за 500 секунд. Сколько миллионов км от Земли до Солнца?', 'num', ['150'], '150 million km', '150 млн км'],
  ]],
  ['ast', [
    [7, "Quyosh tizimidagi eng katta sayyora qaysi?",
      'Какая планета самая большая в Солнечной системе?', 'word', ['Yupiter', 'Jupiter', 'Yupitr'], 'Yupiter', 'Юпитер'],
    [8, "Qaysi sayyora «Qizil sayyora» deb ataladi?",
      'Какую планету называют «Красной планетой»?', 'word', ['Mars'], 'Mars', 'Марс'],
    [9, "Mirzo Ulug'bek rasadxonasi qaysi shaharda qurilgan?",
      'В каком городе построена обсерватория Мирзо Улугбека?', 'word', ['Samarqand', 'Samarkand'], 'Samarqand', 'Самарканд'],
    [10, "Ulug'bek rasadxonasidagi ulkan sekstant qoldiqlarini 1908-yilda qaysi arxeolog topgan? (familiyasini yozing)",
      'Какой археолог в 1908 году нашёл остатки огромного секстанта обсерватории Улугбека? (напишите фамилию)', 'word', ['Vyatkin', 'Vatkin'], 'Vyatkin', 'Вяткин'],
    [11, "Yupiterning eng katta yo'ldoshi qaysi?",
      'Какой спутник Юпитера самый большой?', 'word', ['Ganimed', 'Ganymede', 'Ganimedes'], 'Ganimed', 'Ганимед'],
  ]],
  ['tar', [
    [7, "Mirzo Ulug'bek qaysi buyuk sarkardaning nabirasi?",
      'Внуком какого великого полководца был Мирзо Улугбек?', 'words', ['Amir Temur', 'Temur', 'Temurlang', 'Tamerlan', 'Timur', 'Amir Timur', 'Emir Timur'], 'Amir Temur', 'Амир Темур'],
    [8, "Samarqanddagi Ulug'bek madrasasi qaysi maydonda joylashgan?",
      'На какой площади Самарканда находится медресе Улугбека?', 'word', ['Registon', 'Registan'], 'Registon', 'Регистан'],
    [9, "Samarqanddagi Ulug'bek madrasasining qurilishi qaysi yilda tugallangan?",
      'В каком году завершилось строительство медресе Улугбека в Самарканде?', 'num', ['1420'], '1420', '1420'],
    [10, "Mirzo Ulug'bekning asl ismi nima bo'lgan?",
      'Каким было настоящее имя Мирзо Улугбека?', 'words', ["Muhammad Tarag'ay", 'Muhammad Taragay', 'Muhammad Taragai', 'Tarag\'ay', 'Taragay', 'Muhammed Taragay'], "Muhammad Tarag'ay", 'Мухаммад Тарагай'],
    [11, "Mirzo Ulug'bek qaysi yilda vafot etgan?",
      'В каком году погиб Мирзо Улугбек?', 'num', ['1449'], '1449', '1449'],
  ]],
  ['eng', [
    [7, "«Qor odam» so'zini ingliz tiliga tarjima qiling.",
      'Переведите на английский язык слово «снеговик».', 'word', ['snowman', 'a snowman', 'snow man'], '{snowman}', '{snowman}'],
    [8, "{December} — yilning nechanchi oyi? Javobni ingliz tilida tartib son bilan yozing (masalan: {first}).",
      '{December} — какой по счёту месяц года? Напишите ответ порядковым числительным на английском (например: {first}).', 'word', ['twelfth', 'twelveth', '12th', 'the twelfth'], '{twelfth}', '{twelfth}'],
    [9, "Qaysi so'z ortiqcha: {snow, ice, frost, sand}?",
      'Какое слово лишнее: {snow, ice, frost, sand}?', 'word', ['sand'], '{sand}', '{sand}'],
    [10, "Yangi yilda o'ziga beriladigan va'da ingliz tilida qanday ataladi? {New Year's …}",
      'Как по-английски называется обещание, которое дают себе на Новый год? {New Year\'s …}', 'word', ['resolution', 'resolutions', "new year's resolution", 'new years resolution'], '{resolution}', '{resolution}'],
    [11, "{LISTEN} so'zining harflaridan tuzilgan, «jim, ovozsiz» ma'nosini beradigan inglizcha so'zni yozing.",
      'Составьте из букв слова {LISTEN} английское слово со значением «тихий, безмолвный».', 'word', ['silent'], '{silent}', '{silent}'],
  ]],
  ['geo', [
    [7, "Qoraqalpog'iston Respublikasining poytaxti qaysi shahar?",
      'Какой город является столицей Республики Каракалпакстан?', 'word', ['Nukus'], 'Nukus', 'Нукус'],
    [8, "O'zbekiston nechta davlat bilan chegaradosh?",
      'Со сколькими государствами граничит Узбекистан?', 'num', ['5'], '5', '5'],
    [9, "Dunyoda ikki karra quruqlik bilan o'ralgan (dengizga chiqish uchun ikki davlatdan o'tish kerak bo'lgan) ikkita davlat bor. Biri — O'zbekiston. Ikkinchisi qaysi?",
      'В мире два «дважды внутриконтинентальных» государства (чтобы выйти к морю, нужно пересечь две страны). Одно из них — Узбекистан. Какое второе?', 'word', ['Lixtenshteyn', 'Lihtenshteyn', 'Liechtenstein', 'Lixtenshtein', 'Lihtenshtein'], 'Lixtenshteyn', 'Лихтенштейн'],
    [10, "Yangi yilni dunyoda birinchilardan bo'lib kutib oladigan Kiritimati oroli qaysi okeanda joylashgan?",
      'В каком океане находится остров Киритимати, который одним из первых в мире встречает Новый год?', 'word', ['Tinch', 'Tinch okeani', 'Tixiy', 'Tixiy okean', 'Pacific', 'Tinch okean'], 'Tinch okeani', 'Тихий океан'],
    [11, "Qishda Toshkent va London o'rtasidagi vaqt farqi necha soat?",
      'Какова разница во времени между Ташкентом и Лондоном зимой (в часах)?', 'num', ['5'], '5', '5'],
  ]],
  ['mat', [
    [7, "2026 + 2027 + 2028 yig'indisini 3 ga bo'lsak, nima chiqadi?",
      'Что получится, если сумму 2026 + 2027 + 2028 разделить на 3?', 'num', ['2027'], '2027', '2027'],
    [8, "To'g'ri to'rtburchakning perimetri 36 sm, uzunligi enidan 2 marta katta. Uning yuzi necha sm²?",
      'Периметр прямоугольника 36 см, длина в 2 раза больше ширины. Чему равна его площадь (см²)?', 'num', ['72'], '72 sm²', '72 см²'],
    [9, "√2027 ga eng yaqin butun sonni toping.",
      'Найдите целое число, ближайшее к √2027.', 'num', ['45'], '45', '45'],
    [10, "2027 tub sonmi? Tub bo'lsa, 2027 ni yozing; aks holda uning eng kichik tub bo'luvchisini yozing.",
      'Является ли 2027 простым числом? Если да — напишите 2027, если нет — его наименьший простой делитель.', 'num', ['2027'], "2027 (tub son)", '2027 (простое число)'],
    [11, "f(x) = x³ − 3x funksiyaning [0; 2] kesmadagi eng kichik qiymatini toping.",
      'Найдите наименьшее значение функции f(x) = x³ − 3x на отрезке [0; 2].', 'num', ['-2'], '−2', '−2'],
  ]],
  ['man', [
    [7, "Oilada 4 aka-uka bor, har birining bittadan singlisi bor. Oilada jami nechta farzand?",
      'В семье 4 брата, и у каждого есть одна сестра. Сколько всего детей в семье?', 'num', ['5'], '5', '5'],
    [8, "Ketma-ketlikni davom ettiring: 1, 1, 2, 3, 5, 8, 13, …",
      'Продолжите последовательность: 1, 1, 2, 3, 5, 8, 13, …', 'num', ['21'], '21', '21'],
    [9, "5 ta mushuk 5 daqiqada 5 ta sichqon tutadi. 100 daqiqada 100 ta sichqon tutish uchun nechta mushuk kerak?",
      '5 кошек ловят 5 мышей за 5 минут. Сколько нужно кошек, чтобы поймать 100 мышей за 100 минут?', 'num', ['5'], '5', '5'],
    [10, "Raqamlari yig'indisi 20 ga teng bo'lgan eng kichik natural sonni toping.",
      'Найдите наименьшее натуральное число, сумма цифр которого равна 20.', 'num', ['299'], '299', '299'],
    [11, "1 dan 100 gacha bo'lgan sonlar yozildi. 7 raqami jami necha marta yozilgan?",
      'Выписали все числа от 1 до 100. Сколько раз написана цифра 7?', 'num', ['20'], '20', '20'],
  ]],
  ['kim', [
    [7, "Suv muzlaganda uning hajmi kattalashadimi yoki kichrayadimi? (bitta so'z)",
      'Когда вода замерзает, её объём увеличивается или уменьшается? (одно слово)', 'word',
      ['kattalashadi', 'ortadi', 'oshadi', 'kengayadi', 'katta', 'kattalashadi hajmi', 'uvelichivaetsya', 'uvelichitsya', 'rasshiryaetsya', 'bolshe'], 'Kattalashadi', 'Увеличивается'],
    [8, "Mendeleyev davriy jadvalidagi birinchi element qaysi?",
      'Какой элемент стоит первым в периодической таблице Менделеева?', 'word', ['Vodorod', 'Vodorod H', 'H', 'Hydrogen'], 'Vodorod (H)', 'Водород (H)'],
    [9, "Archa ignabarglari qishda ham yashil bo'lib turadi. O'simliklarga yashil rang beradigan pigment qanday ataladi?",
      'Хвоя ёлки остаётся зелёной и зимой. Как называется пигмент, придающий растениям зелёный цвет?', 'word', ['Xlorofill', 'Xlorofil', 'Chlorophyll', 'Hlorofill'], 'Xlorofill', 'Хлорофилл'],
    [10, "Oltinning kimyoviy belgisi qanday yoziladi?",
      'Как обозначается химический символ золота?', 'word', ['Au'], 'Au', 'Au'],
    [11, "6 g vodorod (H₂) necha mol bo'ladi?",
      'Сколько моль составляют 6 г водорода (H₂)?', 'num', ['3'], '3 mol', '3 моль'],
  ]],
  ['ast', [
    [7, "Quyoshga eng yaqin sayyora qaysi?",
      'Какая планета ближе всего к Солнцу?', 'word', ['Merkuriy', 'Merkuri', 'Mercury', 'Merkury'], 'Merkuriy', 'Меркурий'],
    [8, "Shimoliy yarimsharda yilning eng uzun tuni qaysi oyda bo'ladi?",
      'В каком месяце в Северном полушарии бывает самая длинная ночь года?', 'word', ['dekabr', 'dekabrda', 'december'], 'Dekabr', 'Декабрь'],
    [9, "Qaysi sayyora o'z o'qi atrofida «yonboshlab» aylanadi (o'qi deyarli orbita tekisligida yotadi)?",
      'Какая планета вращается «лёжа на боку» (её ось почти лежит в плоскости орбиты)?', 'word', ['Uran', 'Uranus'], 'Uran', 'Уран'],
    [10, "Quyosh tizimidagi eng baland vulqon — Olimp tog'i qaysi sayyorada joylashgan?",
      'На какой планете находится самый высокий вулкан Солнечной системы — гора Олимп?', 'word', ['Mars'], 'Mars', 'Марс'],
    [11, "Quyoshdan keyin Yerga eng yaqin yulduz qaysi?",
      'Какая звезда ближе всего к Земле после Солнца?', 'words',
      ['Proksima Sentavr', 'Proksima', 'Proxima', 'Proxima Centauri', 'Proksima Sentavra', 'Proksima Tsentavra', 'Proksima Centavra', 'Proksima Sentavri'], 'Proksima Sentavr', 'Проксима Центавра'],
  ]],
  ['tar', [
    [7, "Amir Temur va Mirzo Ulug'bek dafn etilgan Samarqanddagi maqbara qanday ataladi?",
      'Как называется мавзолей в Самарканде, где похоронены Амир Темур и Мирзо Улугбек?', 'words',
      ["Go'ri Amir", 'Gur Amir', 'Guri Amir', 'Gur Emir', 'Gur-Emir', 'Gori Amir', 'Guri Emir'], "Go'ri Amir", 'Гур-Эмир'],
    [8, "«Algoritm» so'ziga nomi asos bo'lgan buyuk olim kim?",
      'Имя какого великого учёного легло в основу слова «алгоритм»?', 'words',
      ['al-Xorazmiy', 'Xorazmiy', 'Al Xorazmiy', 'Muhammad al-Xorazmiy', 'Horezmi', 'Xorezmi', 'al-Xorezmi', 'Khwarizmi', 'al-Khwarizmi', 'Muso al-Xorazmiy'], 'al-Xorazmiy', 'аль-Хорезми'],
    [9, "«Tib qonunlari» asarining muallifi kim?",
      'Кто автор «Канона врачебной науки»?', 'words', ['Ibn Sino', 'Abu Ali ibn Sino', 'Avitsenna', 'Avicenna', 'Ibn Sina', 'Ibn Sinno'], 'Ibn Sino', 'Ибн Сина'],
    [10, "Abu Rayhon Beruniy qaysi tarixiy viloyatda tug'ilgan?",
      'В какой исторической области родился Абу Райхан Беруни?', 'word', ['Xorazm', 'Horazm', 'Xorezm', 'Horezm', 'Khwarazm', 'Khorezm'], 'Xorazm', 'Хорезм'],
    [11, "Ulug'bek rasadxonasi nechanchi asrda qurilgan? (raqam bilan)",
      'В каком веке построена обсерватория Улугбека? (цифрой)', 'num', ['15', 'XV'], 'XV asr', 'XV век'],
  ]],
  ['fiz', [
    [7, "Tovush havoda taxminan 340 m/s tezlikda tarqaladi. Salyut chaqnaganidan 3 sekund o'tib uning ovozi eshitildi. Salyutgacha masofa necha metr?",
      'Звук в воздухе распространяется со скоростью около 340 м/с. Звук салюта услышали через 3 секунды после вспышки. Каково расстояние до салюта (м)?', 'num', ['1020'], '1020 m', '1020 м'],
    [8, "Muz 0 °C da eriyotganda uning harorati qanday o'zgaradi? (bitta so'z)",
      'Как меняется температура льда, пока он тает при 0 °C?', 'word',
      ["o'zgarmaydi", 'ozgarmaydi', 'uzgarmaydi', "o'zgarmas", 'ne menyaetsya', 'ne izmenyaetsya', 'ostaetsya', 'postoyannaya', 'nikak'], "O'zgarmaydi", 'Не меняется'],
    [9, "Kuchlanish 12 V, qarshilik 4 Om bo'lsa, tok kuchi necha amper?",
      'Напряжение 12 В, сопротивление 4 Ом. Чему равна сила тока (А)?', 'num', ['3'], '3 A', '3 А'],
    [10, "Archa chirog'i ketma-ket ulangan 50 ta bir xil lampochkadan iborat, tarmoq kuchlanishi 220 V. Har bir lampochkadagi kuchlanish necha volt?",
      'Гирлянда состоит из 50 одинаковых лампочек, соединённых последовательно, напряжение в сети 220 В. Какое напряжение (В) на каждой лампочке?', 'num', ['4.4'], '4,4 V', '4,4 В'],
    [11, "Prujinali mayatnik yukining massasi 4 marta oshirilsa, tebranish davri necha marta ortadi?",
      'Во сколько раз увеличится период колебаний пружинного маятника, если массу груза увеличить в 4 раза?', 'num', ['2'], '2 marta', 'в 2 раза'],
  ]],
  ['ny', [
    [7, "2027-yilning 1-yanvari haftaning qaysi kuniga to'g'ri keladi?",
      'На какой день недели приходится 1 января 2027 года?', 'word', ['juma', 'pyatnitsa', 'pyatnica', 'friday'], 'Juma', 'Пятница'],
    [8, "2027-yil kabisa yilimi? (ha / yo'q)",
      'Является ли 2027 год високосным? (да / нет)', 'word', ["yo'q", 'yoq', 'net', 'no', 'kabisa emas', 'emas'], "Yo'q", 'Нет'],
    [9, "2027-yilda jami nechta juma kuni bor?",
      'Сколько пятниц в 2027 году?', 'num', ['53'], '53', '53'],
    [10, "Bir sutka (24 soat) davomida soatning soat va minut millari necha marta ustma-ust tushadi?",
      'Сколько раз за сутки (24 часа) совпадают часовая и минутная стрелки?', 'num', ['22'], '22', '22'],
    [11, "2027! (2027 faktorial) soni oxirida nechta nol bor?",
      'Сколькими нулями оканчивается число 2027! (2027 факториал)?', 'num', ['505'], '505', '505'],
  ]],
];


// Qo'shimcha variantlar: "kun:sinf" → [savol uz, savol ru, [javoblar], ko'rsatiladigan uz, ru].
// Asosiy savol 0-variant hisoblanadi; har o'quvchiga variant tasodifiy (lekin doimiy) beriladi.
const VARS = {
  '1:7': [
    ["Archada 3 qator o'yinchoq bor: birinchi qatorda 6 ta, har keyingi qatorda oldingisidan 5 ta ko'p. Jami nechta o'yinchoq?", 'На ёлке 3 ряда игрушек: в первом ряду 6, в каждом следующем на 5 больше, чем в предыдущем. Сколько всего игрушек?', ['33'], '33', '33'],
    ["Archada 3 qator o'yinchoq bor: birinchi qatorda 4 ta, har keyingi qatorda oldingisidan 6 ta ko'p. Jami nechta o'yinchoq?", 'На ёлке 3 ряда игрушек: в первом ряду 4, в каждом следующем на 6 больше, чем в предыдущем. Сколько всего игрушек?', ['30'], '30', '30'],
  ],
  '1:8': [
    ["Sovg'a narxi 120 000 so'm edi. Narx avval 10% ga oshdi, keyin 10% ga kamaydi. Endi sovg'a necha so'm turadi?", 'Подарок стоил 120 000 сумов. Цену сначала повысили на 10%, а потом снизили на 10%. Сколько сумов стоит подарок теперь?', ['118800'], '118 800', '118 800'],
    ["Sovg'a narxi 120 000 so'm edi. Narx avval 30% ga oshdi, keyin 30% ga kamaydi. Endi sovg'a necha so'm turadi?", 'Подарок стоил 120 000 сумов. Цену сначала повысили на 30%, а потом снизили на 30%. Сколько сумов стоит подарок теперь?', ['109200'], '109 200', '109 200'],
  ],
  '1:9': [
    ["x² − 7x + 12 = 0 tenglama ildizlari kvadratlarining yig'indisini toping.", 'Найдите сумму квадратов корней уравнения x² − 7x + 12 = 0.', ['25'], '25', '25'],
    ["x² − 6x + 8 = 0 tenglama ildizlari kvadratlarining yig'indisini toping.", 'Найдите сумму квадратов корней уравнения x² − 6x + 8 = 0.', ['20'], '20', '20'],
  ],
  '1:10': [
    ["Arifmetik progressiyada a₁ = 2, d = 5. Dastlabki 20 ta hadning yig'indisini toping.", 'В арифметической прогрессии a₁ = 2, d = 5. Найдите сумму первых 20 членов.', ['990'], '990', '990'],
    ["Arifmetik progressiyada a₁ = 5, d = 3. Dastlabki 20 ta hadning yig'indisini toping.", 'В арифметической прогрессии a₁ = 5, d = 3. Найдите сумму первых 20 членов.', ['670'], '670', '670'],
  ],
  '1:11': [
    ['log₂ 5000 sonining butun qismini toping.', 'Найдите целую часть числа log₂ 5000.', ['12'], '12', '12'],
    ['log₂ 700 sonining butun qismini toping.', 'Найдите целую часть числа log₂ 700.', ['9'], '9', '9'],
  ],
  '2:7': [
    ["Sinfda 20 o'quvchi bor. Har biri qolgan har bir sinfdoshi bilan bir martadan qo'l berib ko'rishdi. Jami nechta qo'l berib ko'rishish bo'ldi?", 'В классе 20 учеников. Каждый пожал руку каждому однокласснику по одному разу. Сколько всего было рукопожатий?', ['190'], '190', '190'],
    ["Sinfda 30 o'quvchi bor. Har biri qolgan har bir sinfdoshi bilan bir martadan qo'l berib ko'rishdi. Jami nechta qo'l berib ko'rishish bo'ldi?", 'В классе 30 учеников. Каждый пожал руку каждому однокласснику по одному разу. Сколько всего было рукопожатий?', ['435'], '435', '435'],
  ],
  '2:8': [
    ['Ketma-ketlikni davom ettiring: 1, 4, 9, 16, 25, …', 'Продолжите последовательность: 1, 4, 9, 16, 25, …', ['36'], '36', '36'],
    ['Ketma-ketlikni davom ettiring: 3, 8, 15, 24, 35, …', 'Продолжите последовательность: 3, 8, 15, 24, 35, …', ['48'], '48', '48'],
  ],
  '2:9': [
    ["Soat 2:20 ni ko'rsatmoqda. Soat va minut millari orasidagi burchak necha gradus?", 'Часы показывают 2:20. Сколько градусов составляет угол между часовой и минутной стрелками?', ['50'], '50', '50'],
    ["Soat 4:30 ni ko'rsatmoqda. Soat va minut millari orasidagi burchak necha gradus?", 'Часы показывают 4:30. Сколько градусов составляет угол между часовой и минутной стрелками?', ['45'], '45', '45'],
  ],
  '2:10': [
    ["Qutida 7 ta qizil va 4 ta ko'k shar bor. Qorong'ida qutidan eng kamida nechta shar olinsa, ular orasida ikkala rangdagi shar ham bo'lishi aniq bo'ladi?", 'В коробке 7 красных и 4 синих шара. Какое наименьшее число шаров нужно вынуть в темноте, чтобы среди них наверняка были шары обоих цветов?', ['8'], '8', '8'],
    ["Qutida 6 ta qizil va 2 ta ko'k shar bor. Qorong'ida qutidan eng kamida nechta shar olinsa, ular orasida ikkala rangdagi shar ham bo'lishi aniq bo'ladi?", 'В коробке 6 красных и 2 синих шара. Какое наименьшее число шаров нужно вынуть в темноте, чтобы среди них наверняка были шары обоих цветов?', ['7'], '7', '7'],
  ],
  '3:7': [
    ["Massasi 3 kg bo'lgan mandarin qutisi stolga qanday kuch (N) bilan bosadi? (g = 10 N/kg)", 'С какой силой (Н) давит на стол ящик мандаринов массой 3 кг? (g = 10 Н/кг)', ['30'], '30 N', '30 Н'],
    ["Massasi 5 kg bo'lgan mandarin qutisi stolga qanday kuch (N) bilan bosadi? (g = 10 N/kg)", 'С какой силой (Н) давит на стол ящик мандаринов массой 5 кг? (g = 10 Н/кг)', ['50'], '50 N', '50 Н'],
  ],
  '3:8': [
    ["Archadagi 200 ta lampochkaning har birining quvvati 0,5 W. Ular 10 soat yonsa, qancha energiya sarflanadi (kVt·soat)?", 'На ёлке 200 лампочек мощностью 0,5 Вт каждая. Сколько энергии (кВт·ч) они потратят за 10 часов?', ['1'], '1 kVt·soat', '1 кВт·ч'],
    ["Archadagi 80 ta lampochkaning har birining quvvati 0,5 W. Ular 5 soat yonsa, qancha energiya sarflanadi (kVt·soat)?", 'На ёлке 80 лампочек мощностью 0,5 Вт каждая. Сколько энергии (кВт·ч) они потратят за 5 часов?', ['0.2'], '0,2 kVt·soat', '0,2 кВт·ч'],
  ],
  '3:9': [
    ["Chana 6 m/s tezlikdan bir tekis sekinlanib, 2 sekundda to'xtadi. Tezlanish moduli necha m/s²?", 'Санки, равномерно замедляясь, остановились за 2 секунды, двигаясь сначала со скоростью 6 м/с. Чему равен модуль ускорения (м/с²)?', ['3'], '3 m/s²', '3 м/с²'],
    ["Chana 10 m/s tezlikdan bir tekis sekinlanib, 4 sekundda to'xtadi. Tezlanish moduli necha m/s²?", 'Санки, равномерно замедляясь, остановились за 4 секунды, двигаясь сначала со скоростью 10 м/с. Чему равен модуль ускорения (м/с²)?', ['2.5'], '2,5 m/s²', '2,5 м/с²'],
  ],
  '3:10': [
    ["45 m balandlikdan erkin tushgan qor bo'lagi yerga qanday tezlik (m/s) bilan uriladi? (g = 10 m/s², havo qarshiligi hisobga olinmaydi)", 'С какой скоростью (м/с) ударится о землю ком снега, свободно падающий с высоты 45 м? (g = 10 м/с², сопротивлением воздуха пренебречь)', ['30'], '30 m/s', '30 м/с'],
    ["5 m balandlikdan erkin tushgan qor bo'lagi yerga qanday tezlik (m/s) bilan uriladi? (g = 10 m/s², havo qarshiligi hisobga olinmaydi)", 'С какой скоростью (м/с) ударится о землю ком снега, свободно падающий с высоты 5 м? (g = 10 м/с², сопротивлением воздуха пренебречь)', ['10'], '10 m/s', '10 м/с'],
  ],
  '8:7': [
    ["2024 + 2025 + 2026 yig'indisini 3 ga bo'lsak, nima chiqadi?", 'Что получится, если сумму 2024 + 2025 + 2026 разделить на 3?', ['2025'], '2025', '2025'],
    ["2027 + 2028 + 2029 yig'indisini 3 ga bo'lsak, nima chiqadi?", 'Что получится, если сумму 2027 + 2028 + 2029 разделить на 3?', ['2028'], '2028', '2028'],
  ],
  '8:8': [
    ["To'g'ri to'rtburchakning perimetri 48 sm, uzunligi enidan 3 marta katta. Uning yuzi necha sm²?", 'Периметр прямоугольника 48 см, длина в 3 раза больше ширины. Чему равна его площадь (см²)?', ['108'], '108 sm²', '108 см²'],
    ["To'g'ri to'rtburchakning perimetri 30 sm, uzunligi enidan 2 marta katta. Uning yuzi necha sm²?", 'Периметр прямоугольника 30 см, длина в 2 раза больше ширины. Чему равна его площадь (см²)?', ['50'], '50 sm²', '50 см²'],
  ],
  '8:9': [
    ['√1000 ga eng yaqin butun sonni toping.', 'Найдите целое число, ближайшее к √1000.', ['32'], '32', '32'],
    ['√3000 ga eng yaqin butun sonni toping.', 'Найдите целое число, ближайшее к √3000.', ['55'], '55', '55'],
  ],
  '8:10': [
    ["2021 tub sonmi? Tub bo'lsa, 2021 ni yozing; aks holda uning eng kichik tub bo'luvchisini yozing.", 'Является ли 2021 простым числом? Если да — напишите 2021, если нет — его наименьший простой делитель.', ['43'], '43 (2021 = 43 · 47)', '43 (2021 = 43 · 47)'],
    ["2023 tub sonmi? Tub bo'lsa, 2023 ni yozing; aks holda uning eng kichik tub bo'luvchisini yozing.", 'Является ли 2023 простым числом? Если да — напишите 2023, если нет — его наименьший простой делитель.', ['7'], '7 (2023 = 7 · 17²)', '7 (2023 = 7 · 17²)'],
  ],
  '8:11': [
    ["f(x) = x³ − 12x funksiyaning [0; 3] kesmadagi eng kichik qiymatini toping.", 'Найдите наименьшее значение функции f(x) = x³ − 12x на отрезке [0; 3].', ['-16'], '−16', '−16'],
    ["f(x) = x³ − 27x funksiyaning [0; 4] kesmadagi eng kichik qiymatini toping.", 'Найдите наименьшее значение функции f(x) = x³ − 27x на отрезке [0; 4].', ['-54'], '−54', '−54'],
  ],
  '9:7': [
    ["Oilada 3 aka-uka bor, har birining bittadan singlisi bor. Oilada jami nechta farzand?", 'В семье 3 брата, и у каждого есть одна сестра. Сколько всего детей в семье?', ['4'], '4', '4'],
    ["Oilada 6 aka-uka bor, har birining bittadan singlisi bor. Oilada jami nechta farzand?", 'В семье 6 братьев, и у каждого есть одна сестра. Сколько всего детей в семье?', ['7'], '7', '7'],
  ],
  '9:8': [
    ['Ketma-ketlikni davom ettiring: 2, 2, 4, 6, 10, 16, …', 'Продолжите последовательность: 2, 2, 4, 6, 10, 16, …', ['26'], '26', '26'],
    ['Ketma-ketlikni davom ettiring: 1, 3, 4, 7, 11, 18, …', 'Продолжите последовательность: 1, 3, 4, 7, 11, 18, …', ['29'], '29', '29'],
  ],
  '9:9': [
    ["3 ta mushuk 3 daqiqada 3 ta sichqon tutadi. 60 daqiqada 60 ta sichqon tutish uchun nechta mushuk kerak?", '3 кошки ловят 3 мышей за 3 минуты. Сколько нужно кошек, чтобы поймать 60 мышей за 60 минут?', ['3'], '3', '3'],
    ["6 ta mushuk 6 daqiqada 6 ta sichqon tutadi. 120 daqiqada 120 ta sichqon tutish uchun nechta mushuk kerak?", '6 кошек ловят 6 мышей за 6 минут. Сколько нужно кошек, чтобы поймать 120 мышей за 120 минут?', ['6'], '6', '6'],
  ],
  '9:10': [
    ["Raqamlari yig'indisi 25 ga teng bo'lgan eng kichik natural sonni toping.", 'Найдите наименьшее натуральное число, сумма цифр которого равна 25.', ['799'], '799', '799'],
    ["Raqamlari yig'indisi 15 ga teng bo'lgan eng kichik natural sonni toping.", 'Найдите наименьшее натуральное число, сумма цифр которого равна 15.', ['69'], '69', '69'],
  ],
  '9:11': [
    ["1 dan 100 gacha bo'lgan sonlar yozildi. 1 raqami jami necha marta yozilgan?", 'Выписали все числа от 1 до 100. Сколько раз написана цифра 1?', ['21'], '21', '21'],
    ["1 dan 100 gacha bo'lgan sonlar yozildi. 0 raqami jami necha marta yozilgan?", 'Выписали все числа от 1 до 100. Сколько раз написана цифра 0?', ['11'], '11', '11'],
  ],
  '10:11': [
    ["10 g vodorod (H₂) necha mol bo'ladi?", 'Сколько моль составляют 10 г водорода (H₂)?', ['5'], '5 mol', '5 моль'],
    ["4 g vodorod (H₂) necha mol bo'ladi?", 'Сколько моль составляют 4 г водорода (H₂)?', ['2'], '2 mol', '2 моль'],
  ],
  '13:7': [
    ["Tovush havoda taxminan 340 m/s tezlikda tarqaladi. Salyut chaqnaganidan 5 sekund o'tib uning ovozi eshitildi. Salyutgacha masofa necha metr?", 'Звук в воздухе распространяется со скоростью около 340 м/с. Звук салюта услышали через 5 секунд после вспышки. Каково расстояние до салюта (м)?', ['1700'], '1700 m', '1700 м'],
    ["Tovush havoda taxminan 340 m/s tezlikda tarqaladi. Salyut chaqnaganidan 2 sekund o'tib uning ovozi eshitildi. Salyutgacha masofa necha metr?", 'Звук в воздухе распространяется со скоростью около 340 м/с. Звук салюта услышали через 2 секунды после вспышки. Каково расстояние до салюта (м)?', ['680'], '680 m', '680 м'],
  ],
  '13:9': [
    ["Kuchlanish 24 V, qarshilik 6 Om bo'lsa, tok kuchi necha amper?", 'Напряжение 24 В, сопротивление 6 Ом. Чему равна сила тока (А)?', ['4'], '4 A', '4 А'],
    ["Kuchlanish 18 V, qarshilik 3 Om bo'lsa, tok kuchi necha amper?", 'Напряжение 18 В, сопротивление 3 Ом. Чему равна сила тока (А)?', ['6'], '6 A', '6 А'],
  ],
  '13:10': [
    ["Archa chirog'i ketma-ket ulangan 40 ta bir xil lampochkadan iborat, tarmoq kuchlanishi 220 V. Har bir lampochkadagi kuchlanish necha volt?", 'Гирлянда состоит из 40 одинаковых лампочек, соединённых последовательно, напряжение в сети 220 В. Какое напряжение (В) на каждой лампочке?', ['5.5'], '5,5 V', '5,5 В'],
    ["Archa chirog'i ketma-ket ulangan 20 ta bir xil lampochkadan iborat, tarmoq kuchlanishi 220 V. Har bir lampochkadagi kuchlanish necha volt?", 'Гирлянда состоит из 20 одинаковых лампочек, соединённых последовательно, напряжение в сети 220 В. Какое напряжение (В) на каждой лампочке?', ['11'], '11 V', '11 В'],
  ],
  '13:11': [
    ["Prujinali mayatnik yukining massasi 9 marta oshirilsa, tebranish davri necha marta ortadi?", 'Во сколько раз увеличится период колебаний пружинного маятника, если массу груза увеличить в 9 раз?', ['3'], '3 marta', 'в 3 раза'],
    ["Prujinali mayatnik yukining massasi 16 marta oshirilsa, tebranish davri necha marta ortadi?", 'Во сколько раз увеличится период колебаний пружинного маятника, если массу груза увеличить в 16 раз?', ['4'], '4 marta', 'в 4 раза'],
  ],
  '14:9': [
    ['2027-yilda jami nechta shanba kuni bor?', 'Сколько суббот в 2027 году?', ['52'], '52', '52'],
    ['2027-yilda jami nechta dushanba kuni bor?', 'Сколько понедельников в 2027 году?', ['52'], '52', '52'],
  ],
  '14:10': [
    ['12 soat davomida soatning soat va minut millari necha marta ustma-ust tushadi? (00:00 dan 12:00 gacha, 12:00 hisobga olinmaydi)', 'Сколько раз за 12 часов совпадают часовая и минутная стрелки? (с 00:00 до 12:00, не считая 12:00)', ['11'], '11', '11'],
  ],
  '14:11': [
    ['1000! (1000 faktorial) soni oxirida nechta nol bor?', 'Сколькими нулями оканчивается число 1000! (1000 факториал)?', ['249'], '249', '249'],
    ['500! (500 faktorial) soni oxirida nechta nol bor?', 'Сколькими нулями оканчивается число 500! (500 факториал)?', ['124'], '124', '124'],
  ],
};

const HINT = {
  num: ['Javob: son', 'Ответ: число'],
  word: ["Javob: bitta so'z", 'Ответ: одно слово'],
  words: ["Javob: 1–2 so'z", 'Ответ: 1–2 слова'],
};

const mk = (quz, qru, a, suz, sru, kind) => ({
  q: { uz: uz(quz), ru: qru.replace(/[{}]/g, '') },
  hint: { uz: uz(HINT[kind][0]), ru: HINT[kind][1] },
  a,
  show: { uz: uz(suz), ru: sru.replace(/[{}]/g, '') },
});

export const PUZZLES = RAW.map(([cat, rows], i) => ({
  day: i + 1,
  cat: { uz: uz(C[cat][0]), ru: C[cat][1] },
  g: Object.fromEntries(rows.map(([gr, quz, qru, kind, a, suz, sru]) => {
    const base = mk(quz, qru, a, suz, sru, kind);
    const extra = (VARS[`${i + 1}:${gr}`] || []).map((v) => mk(v[0], v[1], v[2], v[3], v[4], kind));
    return [gr, { ...base, variants: [base, ...extra] }];
  })),
}));

export const DAYS = PUZZLES.length; // 14
