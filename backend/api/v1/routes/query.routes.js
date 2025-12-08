import express from "express";
import { verifyAuth } from "../../../middleware/auth.middleware.js";
import { handleQuery } from "../../../controllers/query.controller.js";


const router = express.Router();

router.post("/", verifyAuth, handleQuery);

export default router;