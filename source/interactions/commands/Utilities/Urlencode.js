const { createGeneratedUtilityCommand } = require("./_generatedFactory");

module.exports = createGeneratedUtilityCommand({
  mode: "encode",
  name: "urlencode",
  aliases: ["urlencode"],
  title: "URL Encode",
  description: "URL Encode utility.",
  usage: ["urlencode <text>"],
  examples: ["urlencode flowclient"],
  group: "encoding",
  algorithm: "urlencode"
});
