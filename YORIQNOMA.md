# Mirzo Uluğbek arçasi — joylaş yöriqnomasi

Sayt Vercel'da işlaydi, ma'lumotlar Upstash bepul bazasida saqlanadi. Hammasi bepul tarifda.
Taxminan 10 daqiqa ketadi. 11-dekabr kuni bajaring, 12-dekabr soat 08:00 da birinçi jumboq avtomatik oçiladi.

## 1. GitHub'ga yuklaş

1. github.com saytiga kiring, yuqori öng burçakdagi **+** → **New repository**.
2. Nomi: `ulugbek-arca`. **Private** ni tanlang. **Create repository** ni bosing.
3. Oçilgan sahifada **uploading an existing file** havolasini bosing.
4. Zip arxivni oçing. Ičidagi **barça fayl va papkalarni** (`api`, `data`, `lib`, `public`, `package.json`, `vercel.json` va boşqalar) brauzer oynasiga sudrab tashlang.
   Papkaning özini emas, ičidagilarini tashlang.
5. Pastda **Commit changes** ni bosing.

## 2. Vercel'da loyiha oçiş

1. vercel.com saytiga GitHub orqali kiring.
2. **Add New… → Project** → `ulugbek-arca` qarşisida **Import**.
3. **Project Name**: `ulugbek-arca` (sayt manzili `ulugbek-arca.vercel.app` böladi).
   **Framework Preset**: `Other`. Boşqa narsaga teğmang.
4. **Deploy** ni bosing. Bir daqiqada tayyor böladi.

## 3. Ma'lumotlar bazasini ulaş (majburiy)

1. Vercel'da loyihaga kiring → yuqoridagi **Storage** bölimi.
2. **Create Database** (yoki **Browse Marketplace**) → **Upstash** → **Upstash for Redis**.
3. Tarif: **Free**. Hudud (region): **Frankfurt (eu-central-1)** — Toşkentga eng yaqini.
4. Yaratilgandan keyin **Connect Project** → `ulugbek-arca` → barça muhitlarni (Production, Preview, Development) belgilang → **Connect**.

Baza ulanmagan bölsa, sayt işlamaydi va admin panelda «Ma'lumotlar bazasi ulanmagan» degan yozuv çiqadi.
Bu ataylab qilingan: aks holda öquvçilarning javoblari yöqolib ketişi mumkin edi.

## 4. Admin parolini qöyiş

1. Loyiha → **Settings → Environment Variables**.
2. **Key**: `ADMIN_PASSWORD`, **Value**: faqat siz biladigan kuçli parol (kamida 10 belgi). **Save**.
3. **Deployments** bölimi → eng yuqoridagi deploy yonidagi **⋯** → **Redeploy**. Bu baza va parol kuçga kirişi uçun kerak.

## 5. Tekşiriş va sinov

1. `https://ulugbek-arca.vercel.app/admin.html` ni oçing va parol bilan kiring.
   Tepada **«baza: Upstash»** yozilgan bölişi kerak.
2. **Umumiy** bölimi → **Sinov rejimi** → `1-kun` → **Qöllaş**.
3. Telefoningizdan bosh sahifani oçing, ismingizni yozib arçaga qöşiling, jumboqqa javob bering.
   Sinov rejimida boşqa kunlarni ham tanlab köring.
4. Hammasi ma'qul bölsa: **Tozalaş** bölimi → `TOZALASH` deb yozing → **Hammasini öçiriş**.
   Bu sinov ma'lumotlarini öçiradi va sinov rejimini öçiradi.
   Buni **12-dekabr soat 08:00 dan oldin** albatta bajaring.

## 5a. PIN-kodlarni tarqatiş (12-dekabrgaça)

1. **Admin → PIN-kodlar → «Barça sinflar varaqlarini çop etiş»**. Har sinf uçun bitta A4 varaq çiqadi.
2. Qatorlarni qirqing (har birida öquvçining F.I.Sh., PIN-kodi va qisqa yöriqnoma) va sinf rahbarlariga bering.
3. Öquvçi saytda: sinfini → ismini tanlaydi → PIN-kodni yozadi → tilagini yozadi. Boşqa telefondan ham shu tartibda kiradi (5 tagaça qurilma).
4. Yangi öquvçi kelsa yoki ism xato bölsa — **Admin → Sinflar** bölimida röyxatni tuzating, keyin **PIN-kodlar**dan shu sinf varağini qayta çop eting.
5. PIN-kod begona qölga tuşsa — shu sinf uçun **«PIN-kodlarni yangilaş»** va varaqni qayta tarqating.

## 6. Tanlov davomida

- **Har kuni ertalab** Telegram kanalga havola tasşang: `https://ulugbek-arca.vercel.app`.
  Ulaşganda chiroyli rasm (arça va sarlavha) avtomatik çiqadi.
- **Admin → Öquvçilar**: yomon tilak örtib ketsa «Yaşiriş». PIN-kodini unutsa — **PIN-kodlar** bölimida bor.
- **Admin → Shubhali**: juda tez berilgan tögri javoblar va bir sinfdagi bir xil notögri javoblar. Kerak bölsa javobni «Bekor qiliş».
- **Admin → Jumboqlar**: savol yoki javobda xato topilsa, tuzating va **«Shu kun javoblarini qayta tekşiriş»** ni bosing. Ballar qayta hisoblanadi.
- **Admin → Körinish**: ranglar, sarlavha, e'lon matni, logolar.
- **Admin → Umumiy → «Jumboqlarni vaqtinça töxtatiş»**: favqulodda holatda javob qabul qilişni töxtatadi.

## 7. Final (25-dekabr)

**Jonli final.** Har sinfdan ball böyiça eng yaxşi 1 öquvçi finalga çiqadi.
1. **Admin → Final**: boşlaniş vaqtini (masalan 25-dekabr 14:00) va davomiyligini (10 daqiqa) belgilang. Savollarni ham shu yerda körib, özgartirişingiz mumkin.
2. 25-dekabr ertalab **Finalçilar** jadvalini tekşiring. «teng» deb belgilangan sinflarda finalçini sinf rahbari bilan kelişib qölda tanlang.
3. Finalçilarni belgilangan vaqtda bir xonaga yiğing. Ular öz telefonidan (yoki maktab kompyuteridan) saytga kirib, **Jumboq** bölimida 5 ta savolga javob beradi. Telefonlarni faqat sayt uçun işlatişlarini kuzating.
4. Natijalar **Admin → Final → Natijalar** jadvalida. Tayyor bölganda **«Natijalarni saytda e'lon qiliş»**.

**Umumiy yakun:**
1. Oxirgi (14-) jumboq 25-dekabr soat 08:00 da oçiladi.
2. Tantanali yakun vaqtida **Admin → Umumiy → «Finalni e'lon qiliş»** ni bosing.
   Javob qabul qiliş töxtaydi, 14-kun natijalari hisoblanadi, arça çöqqisidagi yulduz yonadi, bosh sahifada ğolib sinf va eng yaxşi öquvçilar çiqadi.
3. **Admin → Sertifikat**: kimlarga berilişini belgilang, direktor ismini yozing → **Sertifikatlarni tayyorlaş** → yangi oynada **Çop etiş / PDF**.
   Çop etiş oynasida «Fon grafikasi» (Background graphics) yoqilgan bölsin, qoğoz A4, yotiq (landscape).

## Qoidalar (qisqaça)

| Nima | Qanday |
|---|---|
| Jumboq | Har kuni 08:00 dan 22:00 gaça oçiq. Oçgandan keyin javob uçun 3 daqiqa (shaxsiy taymer). Bitta uriniş. Ikkala vaqt ham admin panelda özgaradi. |
| Tögri javob | +10 ball |
| «Oltin şar» | Kun davomida birinçi tögri topgan 50 kişiga +5 ball (sonini adminda özgartiriş mumkin) |
| Seriya | Ketma-ket 5 kun topsa +5 ball |
| Natija | Ertasi kuni 08:00 da körinadi (javoblar boşqalarga oldindan oşkor bölmasligi uçun) |
| Osmondagi yulduz | Kunda kamida 30 ta tögri javob yiğilsa yonadi (sonini adminda özgartiriş mumkin). 15-yulduz finalda yonadi |
| Sinf reytingi | Sinfdagi barça ballar ÷ sinfdagi öquvçilar soni (adminda belgilangan son) |
| Til | A sinflar — özbekça (yangi alifbo), B sinflar — rusça |
| Variantlar | Sonli jumboqlarda har öquvçiga boşqa sonlar tuşadi — javobni çatga taşlaş foydasiz |
| Halollik | Jumboqni oçişdan oldin «Javobni özim topaman» belgisi qöyiladi |

## Kompyuterda sinab köriş (ixtiyoriy)

Node.js örnatilgan bölsa: `npm install`, keyin `npm run dev` → http://localhost:3000.
Admin paroli: `sinov123`. Ma'lumotlar faqat xotirada saqlanadi. PIN-kodlar admin panelda körinadi.
