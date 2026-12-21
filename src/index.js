require('dotenv').config();

const {
  Client,
  GatewayIntentBits,
  Partials,
  Events
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ],
  partials: [Partials.Message, Partials.Channel]
});

client.once(Events.ClientReady, (bot) => {
  console.log(`${bot.user.tag} is online!`);
  bot.user.setActivity('Waffie Studio');
});

client.on(Events.GuildMemberAdd, async (member) => {
  const channel = member.guild.systemChannel;
  if (!channel) return;

  channel.send(`Welkom ${member}! Veel plezier op **${member.guild.name}**!`);
});

client.on(Events.MessageDelete, async (message) => {
  if (!message.guild || message.author?.bot) return;

  const channel = message.guild.systemChannel;
  if (!channel) return;

  channel.send(
    `Een bericht van **${message.author?.tag || 'onbekend'}** is verwijderd.`
  );
});

client.on(Events.MessageUpdate, async (oldMessage, newMessage) => {
  if (!newMessage.guild || oldMessage.content === newMessage.content) return;
  if (newMessage.author?.bot) return;

  const channel = newMessage.guild.systemChannel;
  if (!channel) return;

  channel.send(
    `Een bericht van **${newMessage.author?.tag || 'onbekend'}** is bewerkt.`
  );
});

client.login(process.env.DISCORD_TOKEN);
