const openai = require('openai');
const dotenv =require('dotenv');
const { default: OpenAI } = require('openai');

dotenv.config();

const client = new OpenAI({
    apiKey:process.env.XAI_API_KEY,
    baseURL:"https://api.groq.com/openai/v1"
});

module.exports =  client;