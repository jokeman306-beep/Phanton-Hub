const { Client, GatewayIntentBits, Events } = require('discord.js');
const fs = require('fs');
const express = require('express');
require('dotenv').config();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

function generateCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function saveKey(code, type) {
  let keys = {};
  if (fs.existsSync('keys.json')) {
    keys = JSON.parse(fs.readFileSync('keys.json', 'utf8'));
  }
  keys[code] = { type, created: Date.now(), used: false };
  fs.writeFileSync('keys.json', JSON.stringify(keys, null, 2));
}

client.once(Events.ClientReady, c => {
  console.log(`✅ Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'generate') {
    const type = interaction.options.getString('type');
    const code = generateCode();
    saveKey(code, type);
    await interaction.reply(`✅ New **${type}** key generated: \`${code}\``);
  }
});

// Express API for Roblox
const app = express();
app.get('/keys', (req, res) => {
  if (fs.existsSync('keys.json')) {
    res.json(JSON.parse(fs.readFileSync('keys.json', 'utf8')));
  } else {
    res.json({});
  }
});

app.listen(3000, () => console.log('🌍 API running at http://localhost:3000/keys'));

client.login(process.env.TOKEN);
