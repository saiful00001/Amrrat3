const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// কনফিগারেশন (এগুলো .env ফাইলে রাখুন)
const TOKEN = '8233480084:AAFmjz-JkW5j_r2-SpNuW30a8BC31xgwhvg';
const CHAT_ID = '6117310550';
const PORT = process.env.PORT || 3000;

const bot = new TelegramBot(TOKEN, { polling: true });
const app = express();

app.use(express.json());

// বেসিক রুট
app.get('/', (req, res) => {
  res.send('Device Security Monitor is Running!');
});

// ডিভাইস থেকে ডেটা পেলে টেলিগ্রামে নোটিফাই করুন
app.post('/alert', (req, res) => {
  const { message, deviceId } = req.body;
  
  if (!message || !deviceId) {
    return res.status(400).send('Missing data!');
  }

  bot.sendMessage(
    CHAT_ID,
    `⚠️ **Alert from Device ${deviceId}:**\n\n${message}`,
    { parse_mode: 'Markdown' }
  );

  res.send('Alert sent!');
});

// সার্ভার শুরু করুন
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  bot.sendMessage(CHAT_ID, `🔒 Device Monitor Started on Port ${PORT}`);
});

// বট কমান্ড হ্যান্ডলিং
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    '🛡️ **Device Security Monitor**\n\nএই বটটি আপনার ডিভাইসের নিরাপত্তা নোটিফিকেশন পাবেন।',
    { parse_mode: 'Markdown' }
  );
});
