// src/api/v1/routes/query.routes.js
import express from "express";
import Faq from "../../../models/Faq.js";
import { similarityScore } from "../../../utils/similarity.js";
import { verifyAuth } from "../../../middleware/auth.middleware.js";
import ai from "../../../config/gemini.js";   // Imported Gemini instance
import dotenv from "dotenv";
dotenv.config();
const router = express.Router();
console.log("inside query routes");
router.post("/", verifyAuth, async (req, res) => {
    console.log("outside try")
  try {
    console.log("inside try")
    const { question } = req.body;
    console.log(" Received question:", question);

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    // Fetch all FAQs
    const faqs = await Faq.find({});
    if (!faqs.length) {
      return res.status(500).json({ error: "No FAQs found in database" });
    }

    // Find best FAQ using similarity score
    let bestFaq = null;
    let bestScore = -1;

    for (const faq of faqs) {
      const score = similarityScore(question, faq.question);
      if (score > bestScore) {
        bestScore = score;
        bestFaq = faq;
      }
    }

    if (!bestFaq) {
      return res.status(404).json({ error: "No matching FAQ found" });
    }

    // Build prompt
    const prompt = `
User question: "${question}"

Use this FAQ as context:

FAQ #${bestFaq.qNum}
Q: ${bestFaq.question}
A: ${bestFaq.answer}

Answer in a helpful, simple way and include:
(Ref: Question #${bestFaq.qNum})
`;

    // Call Gemini using your exact method
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const answer = response.text || "No response from model";
    console.log(answer);

    return res.json({
      answer,
      reference: `Question #${bestFaq.qNum}`,
    });

  } catch (error) {
    console.log('inside catch')
    console.error(" Gemini Query Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;