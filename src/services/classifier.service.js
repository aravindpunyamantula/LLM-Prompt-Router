const client  = require("../config/congifGrok");

async function classify_intent(message) {
  const prompt = `Classify the user intent.
    choose one label:
    code, data, writing, career, unclear
    return ONLY JSON:
    {
        "intent":"label",
        "confidence":0.0-1.0
    }

    User message:
    ${message}
    `;

  try {
    const response = await client.chat.completions.create({
      model: process.env.LLM_MODEL,
      messages: [{ role: "user", content: prompt }],
    });
    const text = response.choices[0].message.content;

    return JSON.parse(text);
  } catch (e) {
    console.log(`Error ${e}`);

    return {
      intent: "unclear",
      confidence: 0.0,
    };
  }
}

module.exports = classify_intent;
