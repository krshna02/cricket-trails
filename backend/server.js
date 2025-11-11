// ================================
// 🏏 Cricket Trials Backend Server
// ================================

import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ Manually handle CORS + OPTIONS preflight
const allowedOrigins = [
  "https://cricket-trails.vercel.app", // deployed frontend
  "http://localhost:5173",             // dev
];

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());

// 🗂️ Ensure data dir exists
const dataDir = path.join(__dirname, "data");
const filePath = path.join(dataDir, "registrations.json");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");

// ✅ POST: Save registration
app.post("/api/register", (req, res) => {
  const formData = req.body;
  console.log("✅ New Registration:", formData);

  try {
    const existing = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    existing.push({ ...formData, timestamp: new Date().toISOString() });
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    res.json({ success: true, message: "Player registered successfully!" });
  } catch (err) {
    console.error("❌ Error saving data:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error saving data." });
  }
});

// ✅ GET: fetch all registrations
app.get("/api/registrations", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json({ success: true, registrations: data });
  } catch (err) {
    console.error("❌ Error reading data:", err);
    res
      .status(500)
      .json({ success: false, message: "Error reading registrations." });
  }
});

app.get("/", (req, res) => {
  res.send("🏏 Cricket Trials Backend is live and CORS enabled!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
