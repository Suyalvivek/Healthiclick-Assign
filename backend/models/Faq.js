import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    qNum: { type: Number, required: true, unique: true },
    question: { type: String, required: true },
    answer: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Faq", faqSchema);