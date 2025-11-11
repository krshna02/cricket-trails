// ================================
// 🏏 Cricket Trials Backend Server
// ================================

import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Required setup for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Express app
const app = express();

// ✅ Allow requests only from your frontend
app.use(
  cors({
    origin: [
      "https://cricket-trials.vercel.app", // your deployed frontend
      "http://localhost:5173",             // local dev
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// Middleware
app.use(express.json());

// 🗂️ Ensure data directory exists
const dataDir = path.join(__dirname, "data");
const filePath = path.join(dataDir, "registrations.json");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");

// ✅ POST Route - Save Registration Data
app.post("/api/register", (req, res) => {
  const formData = req.body;
  console.log("✅ New Registration:", formData);

  try {
    const existingData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    existingData.push({
      ...formData,
      timestamp: new Date().toISOString(),
    });
    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

    res.json({ success: true, message: "Player registered successfully!" });
  } catch (error) {
    console.error("❌ Error saving data:", error);
    res.status(500).json({ success: false, message: "Server error saving data." });
  }
});

// ✅ GET Route - Fetch all registrations (for admin use)
app.get("/api/registrations", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json({ success: true, registrations: data });
  } catch (error) {
    console.error("❌ Error reading data:", error);
    res.status(500).json({ success: false, message: "Error reading data." });
  }
});

// Default route
app.get("/", (req, res) => {
  res.send("🏏 Cricket Trials Backend is running successfully!");
});

// ✅ Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
