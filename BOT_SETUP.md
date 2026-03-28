# Telegram Validator Bot - O'rnatish Qo'llanmasi

## Asosiy Talablar
- Node.js 16+ o'rnatilgan bo'lishi
- Telegram akkaunt
- Bitta Telegram Bot Token

---

## 1️⃣ Yangi Bot Token Yaratish

**@BotFather orqali:**
1. Telegram'da [@BotFather](https://t.me/botfather) topib oching
2. `/newbot` yuboring
3. Bot nomi berring (masalan: `ValidatorBot`)
4. Unikal username berring (masalan: `@my_validator_bot_12345`)
5. **Token'ni ko'chiring** - bu qo'llanma yaratiladi

---

## 2️⃣ Environment'ni o'rnatish

`.env.local` faylini oching va token'ni qo'ying:

```env
TELEGRAM_BOT_TOKEN=8779526313:AAFi736BKdfOmt2F6ZVhzJtxe8izrO9gjwQ
PORT=3000
```

⚠️ **OSGONA:** Token'ni hech kimga ko'rsatmang va GitHub'ga push qilmang!

---

## 3️⃣ Dependencies O'rnatish

```bash
npm install
# yoki
pnpm install
```

Bu o'rnatadi:
- `node-telegram-bot-api` - Bot API
- `express` - Web server
- `dotenv` - Environment o'zgaruvchilari

---

## 4️⃣ Bot'ni Ishga Tushirish

```bash
# Oddiy rejim
npm run bot

# Izlanish rejimi (fayl o'zgarsa avtomatik qayta ishga tushariladi)
npm run bot:dev
```

Terminal'da bu chiqishi kerak:
```
[✓] Bot server 3000 portda ishlamoqda...
[✓] Bot polling rejimida...
```

---

## 5️⃣ Telegram'da Test Qilish

Telegram'da bot'ni qidirish:
- `@your_bot_username` topib oching
- `/start` yuboring

**Burilgan komandalar:**
- `/start` - Boshlash va yo'riq
- `/help` - Batafsil ko'rsatma
- `/test` - Test qatorlari

**Yoki to'g'ri qatorni yuboring:**
```
TPGR034125032223
```

Bot javob beriladi:
```
✅ TO'G'RI! Qator formati to'g'ri.

Original: TPGR034125032223
Qayta: TPGR034125032223
```

---

## 📋 Validatsiya Qoidalari

**To'g'ri Format:**
```
TPGR034125032223
^^^^ ^^^^^^^^^^^
4 KATTA harf + 12 raqam
```

**Avtomatik To'g'rilash:**
- `tpgr034125032223` → `TPGR034125032223` ✅

**Xatolar:**
- ❌ `tpgr034125032223` - Kichik harflar
- ❌ `TPGR12345` - Kam raqam
- ❌ `TPGR03412503222A` - Harflar o'rnida
- ❌ `TP_R034125032223` - Noto'g'ri belgi

---

## 🆘 Muammo Tekshirish

**Bot javob bermayapti:**
- Token to'g'ri ekanligini tekshiring
- Token'da bo'sh joy yo'qligiga tekshiring
- `.env.local` fayli mavjud ekanligiga tekshiring

**Terminal'da xato:**
```
Error: Cannot find module 'node-telegram-bot-api'
```
Yechim: `npm install` yoki `pnpm install` qayta jarayoni

**Network xatosi:**
```
polling_error: 401
```
Yechim: Token'ni qayta tekshiring

---

## 📁 Fayl Strukturasi

```
project/
├── scripts/
│   └── telegram-bot.js     ← Asosiy bot kodi
├── .env.local              ← Token'i saqlash (SECRET!)
├── package.json            ← Dependencies
└── BOT_SETUP.md           ← Bu fayl
```

---

## 🔐 Xavfsizlik Maslahat

1. **Token'ni hech kimga ko'rsatmang**
2. **Token'ni GitHub'ga push qilmang** - .gitignore qo'llanadi
3. **Private group'da faqat ishlatish**
4. **Agarda token'ni ko'chiring, @BotFather'ga `/mybots` → bot → `Edit Bot` → `Revoke current token` yuboring**

---

## 📞 Yordam

Agar xato yuzaga kelsa:
1. Terminal'dagi xato xabarini ko'ring
2. Token'ni qayta tekshiring
3. `npm install` qayta jarayoni

Tayyor! Bot'ni ishga tushiring va tekshirishni boshlang! 🚀
