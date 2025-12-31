// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // Allow requests from your frontend
  credentials: true // If you're using cookies or authentication headers
}));
app.use(express.json());

// ✅ Routes
import contactRoutes from "./routes/contactRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";  // 👈 NEW



app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);  // 👈 NEW

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, { dbName: "businessDB" })
  .then(() => console.log("✅ MongoDB Connected to Compass"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 Server is running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
