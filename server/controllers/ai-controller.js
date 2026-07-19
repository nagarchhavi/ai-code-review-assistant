import { reviewCode } from "../services/ai.service.js";
import Review from "../models/review.js";

export const review = async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
      });
    }

    // Gemini AI Review
    const result = await reviewCode(code, language||"javaScript");

    // Save in MongoDB
    const newReview = await Review.create({
      user: req.user.id,
      language: language || "JavaScript",
      code,
      review: result,
    });

    res.status(200).json({
      success: true,
      review: result,
      reviewId: newReview._id,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};