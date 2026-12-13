require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");

const token = process.env.BOT_TOKEN;
const admins = new Set((process.env.ADMIN_IDS || "").split(",").map(x => x.trim()).filter(Boolean));
if (!token || token === "put_your_new_bot_token_here") {
  console.error("Isi BOT_TOKEN di .env terlebih dahulu.");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });
const startedAt = Date.now();
const isAdmin = id => admins.has(String(id));

bot.onText(/\/start/, msg => bot.sendMessage(msg.chat.id,
  "CPanel Kuro Bot aktif.\n/help - bantuan\n/id - Telegram ID\n/status - status admin"
));
bot.onText(/\/help/, msg => bot.sendMessage(msg.chat.id,
  "Perintah:\n/start - mulai\n/help - bantuan\n/id - Telegram ID\n/status - status bot"
));
bot.onText(/\/id/, msg => bot.sendMessage(msg.chat.id, "Telegram ID: " + msg.from.id));
bot.onText(/\/status/, msg => {
  if (!isAdmin(msg.from.id)) return bot.sendMessage(msg.chat.id, "Khusus admin.");
  const seconds = Math.floor((Date.now() - startedAt) / 1000);
  return bot.sendMessage(msg.chat.id, "Status: online\nUptime: " + seconds + " detik\nMode: safe");
});
bot.on("polling_error", err => console.error("Polling error:", err.message));
console.log("CPanel Kuro Bot aktif.");
