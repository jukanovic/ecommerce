import OpenAI from "openai";

export default async function handler(req, res) {
  const { query } = req.body;

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const prompt = `
  You are a shopping assistant. Convert the user's search query into a JSON object with these keys:
  - category (string or null)
  - maxPrice (number or null)
  - minRating (number or null)

  User query: "${query}"
  JSON:
  `;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  const jsonText = completion.choices[0].message.content.trim();
  try {
    const filters = JSON.parse(jsonText);
    res.status(200).json(filters);
  } catch {
    res.status(500).json({ error: "Failed to parse AI response" });
  }
}
