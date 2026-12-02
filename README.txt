PRIVATE ACCESS — TAYYOR SAYT FAYLLARI
========================================

MUHIM:
- Sayt internetga joylanmagan. Bu ZIP faqat tayyor fayllar.
- Hozircha hech qanday tashqi hostingga yuklanmagan.
- Saytni oddiy HTML sifatida ochsangiz, bosh sahifa ko'rinadi, lekin admin va statistika ishlashi uchun Node.js serverini ishga tushirish kerak.
- Server ishlaganda tashrif vaqti yoziladi. Bu paket IP-manzil yoki qurilma ma'lumotlarini saqlamaydi.
- Admin parollarini hostingga joylashdan oldin albatta o'zgartiring.

ICHIDA:
- public/index.html — asosiy sahifa
- public/admin.html — alohida admin paneli
- public/style.css — dizayn
- public/admin.css — admin dizayni
- server.js — server va API
- .env.example — sozlamalar namunasi

ISHGA TUSHIRISH (kompyuterda):
1. Node.js 18 yoki undan yangisini o'rnating.
2. ZIPni papkaga chiqaring.
3. Shu papkada terminal/CMD oching.
4. `npm install` buyrug'ini bajaring.
5. `.env.example` faylidan nusxa olib `.env` nomi bilan saqlang.
6. `.env` ichidagi ikkala parolni va SESSION_SECRET qiymatini o'zgartiring.
7. `npm start` buyrug'ini bajaring.
8. Brauzerda http://localhost:3000 oching.
9. Admin panel: http://localhost:3000/admin.html

TELEFONDA:
Telefonning o'zida ZIPni ko'rish mumkin, ammo serverni ishga tushirish uchun Node.js qo'llab-quvvatlaydigan muhit kerak. Bu fayllar internetga o'z-o'zidan chiqmaydi.

XAVFSIZLIK:
- .env faylini hech kimga yubormang.
- Haqiqiy hostingda SESSION_SECRET va parollarni yangilang.
- Serverdagi JSON fayl oddiy saqlash usuli; katta yoki muhim loyiha uchun ma'lumotlar bazasi va production session store kerak.
