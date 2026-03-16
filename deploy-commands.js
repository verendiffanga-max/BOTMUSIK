import { REST, Routes, SlashCommandBuilder } from "discord.js";

const commands = [
  new SlashCommandBuilder()
    .setName("play")
    .setDescription("Play music")
    .addStringOption(option =>
      option.setName("url")
        .setDescription("YouTube / SoundCloud link")
        .setRequired(true)),

  new SlashCommandBuilder()
    .setName("stop")
    .setDescription("Stop music"),

  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Test bot")
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

await rest.put(
  Routes.applicationCommands(process.env.CLIENT_ID),
  { body: commands }
);

console.log("Commands deployed");