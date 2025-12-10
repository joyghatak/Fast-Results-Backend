// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ====== MIDDLEWARES ======
app.use(cors()); // allow requests from your separate frontend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ====== MODEL ======
const StudentResult = require("./models/StudentResult");

// ====== MONGODB CONNECTION ======
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// ====== SCORING LOGIC ======
const keywordSets = {
  q1: ["time", "space", "complexity", "algorithm", "performance"],
  q2: ["bst", "binary", "search", "tree", "left", "right", "insert"],
  q3: ["stack", "queue", "fifo", "lifo", "push", "pop", "enqueue", "dequeue"],
  q4: ["hash", "collision", "chain", "open", "addressing"],
  q5: ["dynamic", "programming", "dp", "optimal", "subproblem"],
  q6: ["graph", "bfs", "dfs", "vertices", "edges"],
};

function scoreAnswer(text, qKey) {
  if (!text) return 0;
  const ans = text.toLowerCase();
  const kws = keywordSets[qKey] || [];
  let score = 0;
  kws.forEach((kw) => {
    if (ans.includes(kw)) score++;
  });
  return Math.min(score, 5);
}

// ====== ROUTES ======

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Fast Results backend running" });
});

// Evaluate + Save
app.post("/api/evaluate", async (req, res) => {
  try {
    const { name, roll, q1, q2, q3, q4, q5, q6 } = req.body;

    if (!name || !roll) {
      return res.status(400).json({ error: "Name and Roll are required" });
    }

    const q1Marks = scoreAnswer(q1, "q1");
    const q2Marks = scoreAnswer(q2, "q2");
    const q3Marks = scoreAnswer(q3, "q3");
    const q4Marks = scoreAnswer(q4, "q4");
    const q5Marks = scoreAnswer(q5, "q5");
    const q6Marks = scoreAnswer(q6, "q6");

    const totalMarks =
      q1Marks + q2Marks + q3Marks + q4Marks + q5Marks + q6Marks;

    const doc = await StudentResult.create({
      name,
      roll,
      q1Marks,
      q2Marks,
      q3Marks,
      q4Marks,
      q5Marks,
      q6Marks,
      totalMarks,
    });

    res.status(201).json({ message: "Saved", data: doc });
  } catch (err) {
    console.error("Error in /api/evaluate:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Rankings
app.get("/api/rankings", async (req, res) => {
  try {
    const results = await StudentResult.find({})
      .sort({ totalMarks: -1, createdAt: 1 })
      .lean();

    const ranked = results.map((r, idx) => ({
      rank: idx + 1,
      name: r.name,
      roll: r.roll,
      q1Marks: r.q1Marks,
      q2Marks: r.q2Marks,
      q3Marks: r.q3Marks,
      q4Marks: r.q4Marks,
      q5Marks: r.q5Marks,
      q6Marks: r.q6Marks,
      totalMarks: r.totalMarks,
    }));

    res.json({ data: ranked });
  } catch (err) {
    console.error("Error in /api/rankings:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// NOTE: No app.get("/") here, no static index.html

// ====== START SERVER ======
const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`🚀 Fast Results backend running at http://localhost:${PORT}`);
});
