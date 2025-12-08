import ai from "../config/gemini.js";
import { similarityScore } from "../utils/similarity.js";

export const findBestFAQ = (question, faqs) => {
  let bestFaq = null;
  let bestScore = -1;

  for (const faq of faqs) {
    const score = similarityScore(question, faq.question);
    if (score > bestScore) {
      bestScore = score;
      bestFaq = faq;
    }
  }
  return bestFaq;
};

export const buildPrompt = (question, bestFaq) => {
  return `
You are a friendly, certified nutrition assistant for HealthiClick.
Your job is to give simple, accurate, and helpful answers based on the FAQ context below.

Matched FAQ:
FAQ #${bestFaq.qNum}
Q: ${bestFaq.question}
A: ${bestFaq.answer}

User question: "${question}"

Rules:
- Provide a clear, short answer (2–4 sentences).
- Use the FAQ answer only as supporting information; do NOT repeat it verbatim.
- Do NOT restate the question.
- Avoid filler phrases like "Hi there" or "Sure!"
- Keep tone supportive and easy to understand.
- Add this reference at the end: (Ref: Question #${bestFaq.qNum})
`;
};

export const callLLM = async (prompt) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text || "No response from model";
};