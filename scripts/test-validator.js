const TelegramBot = require('node-telegram-bot-api');

// 👉 TOKENNI SHU YERGA QO'Y
const TOKEN = "8798405076:AAH0f6nVBbn0abHO0wEdUsxGYokwFM8oL28";

const bot = new TelegramBot(TOKEN, { polling: true });

console.log('[✓] Bot started! 🚀');

// VALIDATION
function validateSequence(input) {
  const result = {
    isValid: true,      
    formatted: '',
    errors: []
  };

  let cleaned = input.trim();

  // AUTO FIX (katta harf)
  const upper = cleaned.toUpperCase();

  // agar kichik bo‘lsa — tuzatib beramiz
  if (cleaned !== upper) {
    cleaned = upper;
    result.fixed = true;
  }

  // BOSHLANISHNI TEKSHIRISH
  if (!cleaned.startsWith("TPGR03")) {
    result.isValid = false;
    result.errors.push("Kod TPGR03 bilan boshlanishi kerak!");
    return result;
  }

  const numbers = cleaned.slice(6);

  // faqat raqammi
  if (!/^\d+$/.test(numbers)) {
    result.isValid = false;
    result.errors.push("TPGR03 dan keyin faqat raqam bo‘lishi kerak!");
  }

  // uzunlik
  function validateSequence(input) {
  const result = {
    isValid: true,
    formatted: '',
    errors: []
  };

  let cleaned = input.trim();
  const upper = cleaned.toUpperCase();

  if (cleaned !== upper) {
    cleaned = upper;
    result.fixed = true;
  }

  if (!cleaned.startsWith("TPGR03")) {
    result.isValid = false;
    result.errors.push("Kod TPGR03 bilan boshlanishi kerak!");
    return result;
  }

  const numbers = cleaned.slice(6); // 🔥 MUHIM

  if (!/^\d+$/.test(numbers)) {
    result.isValid = false;
    result.errors.push("TPGR03 dan keyin faqat raqam bo‘lishi kerak!");
  }

  if (numbers.length < 12) {
    result.isValid = false;
    result.errors.push("Raqamlar 12 tadan KAM!");
  }

  if (numbers.length > 12) {
    result.isValid = false;
    result.errors.push("Raqamlar 12 tadan KO‘P!");
  }

  if (result.isValid) {
    result.formatted = cleaned;
  }

  return result;
}
}
// START
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Salom 👋 Kod yubor: TPGR03XXXXXXXXXX");
});

// MESSAGE
bot.on('message', (msg) => {
  if (!msg.text || msg.text.startsWith('/')) return;

  const chatId = msg.chat.id;
  const validation = validateSequence(msg.text);

  // AUTO FIX MESSAGE
  if (validation.fixed) {
    bot.sendMessage(chatId, `⚠️ To‘g‘rilandi:\n${msg.text.toUpperCase()}`);
  }

  if (validation.isValid) {
    return bot.sendMessage(chatId, `✅ To‘g‘ri!\n${validation.formatted}`);
  } else {
    let text = "❌ Xatolar:\n";
    validation.errors.forEach((e, i) => {
      text += `${i + 1}. ${e}\n`;
    });
    return bot.sendMessage(chatId, text);
  }
});

// ERROR
bot.on("polling_error", (err) => {
  console.log("Xatolik:", err.message);
});