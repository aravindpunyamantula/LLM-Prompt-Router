const prompts = require('../prompts/prompts');
const client = require('../config/congifGrok');

async function route_and_respond(message, intentData){
    const intent = intentData.intent;

    if(intent === "unclear"){
        return 'Could you clarify if you need help with coding, data analysis, writing, or career advice?';

    }

    const systemPrompt = prompts[intent];

    const res = await client.chat.completions.create({
       model: process.env.LLM_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message}
      ],
    });

    return res.choices[0].message.content;
}

module.exports = route_and_respond;