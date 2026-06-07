import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateTestSteps(userStory: string) {
  const response = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      { role: "user", content: `Create test steps for: ${userStory}` }
    ],
  });

  return response.choices[0].message.content;
}