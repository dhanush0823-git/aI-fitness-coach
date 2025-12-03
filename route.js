import OpenAI from "openai";

export async function POST(req) {
  const body = await req.json();
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const prompt = `
Generate a personalized workout & diet plan:
User: ${JSON.stringify(body)}

Return in JSON:
{
 "workout": [...],
 "diet": [...],
 "tips": "..."
}
  `;

  const completion = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const text = completion.choices[0].message.content;
  return Response.json(JSON.parse(text));
}
