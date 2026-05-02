const { createGeneratedUtilityCommand } = require("./_generatedFactory");

module.exports = createGeneratedUtilityCommand({
  mode: "encode",
  name: "hexencode",
  aliases: ["hexencode"],
  title: "Hex Encode",
  description: "Hex Encode utility.",
  usage: ["hexencode <text>"],
  examples: ["hexencode flowclient"],
  group: "encoding",
  algorithm: "hexencode"
});
