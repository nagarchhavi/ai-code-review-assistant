import connectDB from "./config/db.js";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
dotenv.config();
connectDB();
import express from "express";
import cors from "cors";
import reviewRoutes from "./routes/review-routes.js";
import aiRoutes from "./routes/ai-routes.js";




const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/reviews", reviewRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
  res.send("Server is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});