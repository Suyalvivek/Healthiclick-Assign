import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";


// Fix __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import FAQs from JSON using ESM-friendly import
import faqs from "./faqs.json" with { type: "json" };
import { connectDB } from "./config/db.js";
import Faq from "./models/Faq.js";


const seed = async () => {
  try {
    await connectDB();

    // Remove old entries
    await Faq.deleteMany({});
    console.log(" Old FAQs deleted");

    // Insert new FAQs
    const formattedFaqs = faqs.map((f, index) => ({
      qNum: index + 1,
      question: f.question,
      answer: f.answer,
    }));

    await Faq.insertMany(formattedFaqs);

    console.log(`Seeded ${formattedFaqs.length} FAQs successfully`);
    process.exit(0);
  } catch (err) {
    console.error(" Seeding Error:", err);
    process.exit(1);
  }
};

seed();