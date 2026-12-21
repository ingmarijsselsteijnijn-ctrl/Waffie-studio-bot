require('dotenv').config();

const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Controleer of Waffie Studio online is'),

  new SlashCommandBuilder()
    .setName('say')
    .setDescription('Laat de bot een bericht sturen')
    .addStringOption(option =>
      option
        .setName('bericht')
        .setDescription('Het bericht dat de bot moet sturen')
        .setRequired(true)
    )
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('Slashcommands installeren...');

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands.map(command => command.toJSON()) }
    );

    console.log('Slashcommands zijn geïnstalleerd!');
  } catch (error) {
    console.error(error);
  }
})();
