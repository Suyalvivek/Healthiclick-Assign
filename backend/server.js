import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import faqRoutes from "./api/v1/routes/faq.routes.js";
import queryRoutes from "./api/v1/routes/query.routes.js";
import dotenv from "dotenv";
dotenv.config();
connectDB();
const app = express();
// Middlewares
app.use(cors());
app.use(express.json());
// Base route
app.get("/", (req, res) => {
  res.send(" Diet FAQ ChatBot Backend is running...");
});
app.use("/api/v1/faqs", faqRoutes);
app.use("/api/v1/query", queryRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});