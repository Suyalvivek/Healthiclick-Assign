import express from "express";
import Faq from "../../../models/Faq.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const faqs = await Faq.find({});
  res.json(faqs);
});

export default router;