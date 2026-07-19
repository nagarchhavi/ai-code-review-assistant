import express from "express";
import auth from "../middleware/auth.js";
import { getReviews,deleteReview } from "../controllers/review-controller.js";

const router = express.Router();

router.get("/", auth, getReviews);
router.delete("/:id", auth, deleteReview);
export default router;