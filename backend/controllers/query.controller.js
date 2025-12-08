import Faq from "../models/Faq.js";
import { findBestFAQ, buildPrompt, callLLM } from "../services/query.service.js";


export const handleQuery = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const faqs = await Faq.find({});
    if (!faqs.length) {
      return res.status(500).json({ error: "No FAQs found in database" });
    }

    const bestFaq = findBestFAQ(question, faqs);

    if (!bestFaq) {
      return res.status(404).json({ error: "No matching FAQ found" });
    }

    const prompt = buildPrompt(question, bestFaq);
    const answer = await callLLM(prompt);

    return res.json({
      answer,
      reference: `Question #${bestFaq.qNum}`,
    });

  } catch (error) {
    console.error("Query Controller Error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};