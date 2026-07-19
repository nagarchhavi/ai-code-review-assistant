import express from "express";
import { review } from "../controllers/ai-controller.js";
import auth from "../middleware/auth.js";
const router = express.Router();

router.post("/review",auth, review);

export default router;