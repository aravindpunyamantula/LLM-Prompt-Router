require('dotenv').config();

const express = require('express');

const classify_intent = require('./services/classifier.service');
const route_and_reponse = require('./routes/router');
const logRoute = require('./utils/logger');

const app = express();
app.use(express.json());

app.post("/chat", async(req, res)=>{
    const {message} = req.body;

    const intent = await classify_intent(message);
    const response = await route_and_reponse(message, intent);

    logRoute({
        intent: intent.intent,
        confidence: intent.confidence,
        user_message:message,
        final_response: response
    });

    res.json({
        intent, 
        response
    })
});

app.listen(process.env.PORT || 3000, "0.0.0.0", ()=>{
    console.log("server running on PORT:" + process.env.PORT || 3000);
})