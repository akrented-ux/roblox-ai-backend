const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_KEY
});

app.post("/ask", async (req, res) => {
    const prompt = req.body.prompt;

    const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: "You are an NPC in a Roblox game." },
            { role: "user", content: prompt }
        ]
    });

    res.json({ reply: completion.choices[0].message.content });
});

app.listen(3000);
