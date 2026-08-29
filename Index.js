const { Telegraf } = require('telegraf');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
const WHATSAPP_GROUP_ID = process.env.WHATSAPP_GROUP_ID; // preenche depois

const bot = new Telegraf(TELEGRAM_TOKEN);
const wa = new Client({ authStrategy: new LocalAuth(), puppeteer: { args: ['--no-sandbox'] } });

wa.on('qr', qr => qrcode.generate(qr, { small: true }));
wa.on('ready', () => console.log('WhatsApp conectado!'));
wa.initialize();

bot.on('channel_post', async (ctx) => {
  const msg = ctx.channelPost;
  if (msg.video) {
    const link = await ctx.telegram.getFileLink(msg.video.file_id);
    await wa.sendMessage(WHATSAPP_GROUP_ID, link.href);
  }
});

bot.launch();
