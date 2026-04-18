import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a helpful assistant." },
                { role: "user", content: userMessage }
            ]
        });

        res.json({ reply: response.choices[0].message.content });

    } catch (error) {
        console.error("ERROR:", error.message);
        res.status(500).json({ reply: "Server error or API issue ⚠️" });
    }
});

app.listen(3000, () => {
    console.log("AI Server running on http://localhost:3000");
});

console.log("API KEY:", process.env.OPENAI_API_KEY ? "Loaded" : "Missing");