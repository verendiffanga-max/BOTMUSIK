import { Client, GatewayIntentBits } from "discord.js";
import { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } from "@discordjs/voice";
import play from "play-dl";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const queue = new Map();

client.once("ready", () => {
  console.log("Music bot online!");
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  if (commandName === "play") {
    const url = interaction.options.getString("url");
    const voiceChannel = interaction.member.voice.channel;

    if (!voiceChannel) {
      return interaction.reply("Masuk voice channel dulu.");
    }

    const connection = joinVoiceChannel({
      channelId: voiceChannel.id,
      guildId: interaction.guild.id,
      adapterCreator: interaction.guild.voiceAdapterCreator
    });

    const stream = await play.stream(url);

    const resource = createAudioResource(stream.stream, {
      inputType: stream.type
    });

    const player = createAudioPlayer();

    player.play(resource);
    connection.subscribe(player);

    player.on(AudioPlayerStatus.Idle, () => {
      connection.destroy();
    });

    await interaction.reply("🎵 Memutar musik...");
  }

  if (commandName === "stop") {
    const voiceChannel = interaction.member.voice.channel;

    if (!voiceChannel) {
      return interaction.reply("Masuk voice channel dulu.");
    }

    voiceChannel.guild.voiceStates.cache
      .filter(x => x.member.user.id === client.user.id)
      .forEach(x => x.disconnect());

    interaction.reply("⏹ Musik dihentikan.");
  }

  if (commandName === "ping") {
    interaction.reply("Pong!");
  }
});

client.login(process.env.TOKEN);