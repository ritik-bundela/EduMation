import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import multer from "multer";
import pdfParse from "pdf-parse";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const upload = multer({ dest: "uploads/" });


// 🧠 TEXT → AI
app.post("/api/text", async (req, res) => {
  const { text } = req.body;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: `Explain this in simple way for a video:\n${text}`,
      },
    ],
  });

  res.json({ result: response.choices[0].message.content });
});


// 📄 PDF → TEXT → AI
app.post("/api/pdf", upload.single("file"), async (req, res) => {
  const data = await pdfParse(fs.readFileSync(req.file.path));

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: `Summarize this for a video:\n${data.text}`,
      },
    ],
  });

  res.json({ result: response.choices[0].message.content });
});


// 🖼️ IMAGE → AI
app.post("/api/image", upload.single("file"), async (req, res) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: "Explain this image for a teaching video",
      },
    ],
  });

  res.json({ result: response.choices[0].message.content });
});

app.listen(5000, () => console.log("Server running on 5000"));