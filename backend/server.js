import express from "express";
import cors from "cors";
import fs from "fs-extra";
import path from "path";
import morgan from "morgan";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "registrations.json");

await fs.ensureDir(DATA_DIR);
if (!(await fs.pathExists(DATA_FILE))) await fs.writeJSON(DATA_FILE, []);

// ✅ Register Player
app.post("/api/register", async (req, res) => {
  try {
    const body = req.body;
    if (!body.name || !body.email || !body.mobile || !body.role) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const entry = {
      id: Date.now(),
      name: body.name,
      email: body.email,
      mobile: body.mobile,
      role: body.role,
      bowlerType: body.bowlerType || null,
      bowlerHand: body.bowlerHand || null,
      battingHand: body.battingHand || null,
      battingStyle: body.battingStyle || null,
      primarySkill: body.primarySkill || null,
      createdAt: new Date().toISOString(),
    };

    const existing = await fs.readJSON(DATA_FILE);
    existing.push(entry);
    await fs.writeJSON(DATA_FILE, existing, { spaces: 2 });

    res.json({ success: true, entry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Fetch all registrations
app.get("/api/registrations", async (req, res) => {
  try {
    const data = await fs.readJSON(DATA_FILE);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
