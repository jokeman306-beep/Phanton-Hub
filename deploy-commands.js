const { REST, Routes, SlashCommandBuilder } = require('discord.js');
require('dotenv').config();

const commands = [
  // Generate Command
  new SlashCommandBuilder()
    .setName('generate')
    .setDescription('Generate a 12-digit key code')
    .addStringOption(option =>
      option
        .setName('type')
        .setDescription('Choose key type')
        .setRequired(true)
        .addChoices(
          { name: '24h', value: '24h' },
          { name: '1month', value: '1month' },
          { name: 'lifetime', value: 'lifetime' }
        )
    ),

  // Example: Ping command
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with Pong!'),
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log('⏳ Refreshing application (/) commands...');

    await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands },
    );

    console.log('✅ Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error(error);
  }
})();
