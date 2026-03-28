const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config({ path: '.env.local' });

const TOKEN = "8798405076:AAH0f6nVBbn0abHO0wEdUsxGYokwFM8oL28";

if (!TOKEN) {
  console.error('[ERROR] TELEGRAM_BOT_TOKEN not found in .env.local');
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

console.log('[✓] Telegram Bot started!');

// Validation function
function validateSequence(input) {  
  const errors = [];
  const result = {
    isValid: true,
    original: input,
    formatted: '',
    errors: []
  };

  // Remove spaces
  const cleaned = input.trim();

  // Check if empty
  if (!cleaned) {
    result.isValid = false;
    result.errors.push('Qator bo\'sh. Iltimos raqam kiriting.');
    return result;
  }

  // Check length
  if (cleaned.length !== 16) {
    result.isValid = false;
    result.errors.push(`Qator uzunligi notog\'ri. ${cleaned.length} ta belgi topildi, 16 ta kerak (4 harf + 12 raqam).`);
    return result;
  }

  const letters = cleaned.slice(0, 4);
  const numbers = cleaned.slice(4);

  // Check letters
  if (!/^[A-Za-z]{4}$/.test(letters)) {
    result.isValid = false;
    result.errors.push('Birinchi 4 belgi harflar bolishi kerak (masalan: TPGR yoki tpgr).');
  }

  // Check numbers
  if (!/^[0-9]{12}$/.test(numbers)) {
    result.isValid = false;
    result.errors.push('Oxirgi 12 belgi raqamlar bolishi kerak.');
  }

  if (result.isValid) {
    result.formatted = letters.toUpperCase() + numbers;
  }

  return result;
}

// /start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const text = `Assalomu Aleykum! Men raqam tekshiruvchi botman.

Menga TPGR034125032223 shunga o'xshash raqamlar yuboring:
- Birinchi 4 ta KATTA HARF (TPGR)
- Oxirgi 12 ta RAQAM (034125032223)

Men tekshirib beraman va xatolarni ko'rsataman.

/help - Batafsil yordam ,@Texno_06`;
  
  bot.sendMessage(chatId, text);
});

// /help command
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const text = `Botdan foydalanish:

1. Qatorni yuboring: TPGR034125032223
2. Bot tekshiradi va xatolarni ko'rsatadi

Format:
- Birinchi 4 ta KATTA HARF (TPGR)
- Oxirgi 12 ta RAQAM (034125032223)

Misollar:
✓ TPGR034125032223
✓ tpgr034125032223 (avtomatik katta harfga o'tadi)
✗ tpgr03412503 (12 ta raqam kerak)
✗ TPGR03412503222A (raqamlarning o'rnida harf)`;

  bot.sendMessage(chatId, text);
});

// /test command
bot.onText(/\/test/, (msg) => {
  const chatId = msg.chat.id;
  const testCases = [
    { input: 'TPGR034125032223', status: '✓ To\'g\'ri' },
    { input: 'tpgr034125032223', status: '✓ To\'g\'ri (avtomatik katta harfga)' },
    { input: 'TPGR03412503', status: '✗ Xato (12 ta raqam kerak)' },
    { input: 'TP123GR034125032223', status: '✗ Xato (birinchi 4 ta harf kerak)' },
    { input: 'TPGR03412503222A', status: '✗ Xato (raqamlarning o\'rnida harf)' }
  ];

  let text = 'Test qatorlari:\n\n';
  testCases.forEach(tc => {
    text += `${tc.input} - ${tc.status}\n`;
  });
  
  bot.sendMessage(chatId, text);
});

// Har qanday xabar
bot.on('message', (msg) => {
  if (msg.text.startsWith('/')) return; // /start, /help va /test uchun skip

  const chatId = msg.chat.id;
  const input = msg.text;

  const validation = validateSequence(input);

  if (validation.isValid) {
    const responseText = `✅ Seriya raqam to'g'ri!\n\nFormat: <code>${validation.formatted}</code>`;
    bot.sendMessage(chatId, responseText, { parse_mode: 'HTML' });
  } else {
    let errorText = '❌ Xatolar topildi:\n\n';
    validation.errors.forEach((err, index) => {
      errorText += `${index + 1}. ${err}\n`;
    });
    errorText += `\nShunaqa kiriting: TPGR034125032223`;
    bot.sendMessage(chatId, errorText);
  }
});

// Xatolarni handle qiling
bot.on('polling_error', (error) => {
  console.error('[ERROR] Polling error:', error.code);
});

console.log('[✓] Bot ready. Telegram\'da qidiring...');




function validateSequence(input) {
  const result = {
    isValid: true,
    formatted: '',
    errors: []
  };

  let cleaned = input.trim().toUpperCase(); // auto katta

  if (!cleaned) {
    result.isValid = false;
    result.errors.push("Qator bo‘sh.");
    return result;
  }

  // 🔥 jami uzunlik 16 bo‘lishi kerak
  if (cleaned.length !== 16) {
    result.isValid = false;
    result.errors.push(`Uzunlik xato (${cleaned.length}). 16 ta bo‘lishi kerak.`);
    return result;
  }

  // 🔥 FAqat TPGR03
  if (!cleaned.startsWith("TPGR03")) {
    result.isValid = false;
    result.errors.push("❌ Seriya faqat TPGR03 bilan boshlanishi kerak!");
    return result;
  }

  // 🔥 03 dan keyingi 10 ta raqam
  const numbers = cleaned.slice(6);

  if (!/^\d{10}$/.test(numbers)) {
    result.isValid = false;
    result.errors.push("❌ TPGR03 dan keyin aniq 10 ta raqam bo‘lishi kerak!");
  }

  if (result.isValid) {
    result.formatted = cleaned;
  }

  return result;
}