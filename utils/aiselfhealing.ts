import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function healSelector(html: string, failedSelector: string) {
  const prompt = `
  The following Playwright selector failed: "${failedSelector}"

  Here is the page HTML:
  ${html}

  Suggest a better Playwright locator (only selector, no explanation).
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [{ role: "user", content: prompt }],
  });

  return response.choices[0].message.content?.trim();
}