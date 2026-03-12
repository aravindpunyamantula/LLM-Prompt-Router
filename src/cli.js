const readline = require("readline");
const classify_intent = require("./services/classifier.service");
const route_and_respond = require("./routes/router");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("LLM Prompt Router CLI");
console.log("Type a message and press enter\n");

rl.on("line", async (input) => {

  const intent = await classify_intent(input);

  const response = await route_and_respond(input, intent);

  console.log("\nIntent:", intent.intent);
  console.log("Confidence:", intent.confidence);
  console.log("Response:\n", response);
  console.log("\n--------------------\n");

});