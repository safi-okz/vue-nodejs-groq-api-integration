import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

// ✅ CORS configuration for Vue app
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(cors({
  origin: FRONTEND_URL, // Allow only frontend origin
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"]
}));

app.use(express.json());

app.options("*", cors());

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    // check if the question is related to Vue.js
    if (!/vue(\.js)?/i.test(message)) {
      return res.json({
        reply: "❌ Sorry, I can only answer questions related to Vue.js. Please ask about Vue.",
      });
    }

    // forward the Vue.js question to Groq model
    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-20B", // make sure you have access to this
      messages: [
        {
          role: "system",
          content:
            "You are an assistant that ONLY answers questions about Vue.js. If asked about anything else, politely say you only answer Vue.js questions.",
        },
        { role: "user", content: message },
      ],
    });

    const reply = response.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error("Groq error:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
