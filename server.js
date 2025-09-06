import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

const SYSTEM_PROMPT = `You are the Glass Sales Roleplay Assistant... (shortened for brevity)`;

app.post("/chat", async (req, res) => {
  const { history } = req.body;
  const messages = [{ role: "system", content: SYSTEM_PROMPT }, ...(history || [])];

  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages,
      temperature: 0.7
    })
  });

  const data = await r.json();
  res.json(data);
});

app.listen(3000, () => console.log("Glass Roleplay Bot running at http://localhost:3000"));
