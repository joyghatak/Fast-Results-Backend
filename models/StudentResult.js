// models/StudentResult.js
const mongoose = require("mongoose");

const StudentResultSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    roll: { type: String, required: true, trim: true },
    q1Marks: { type: Number, min: 0, max: 5 },
    q2Marks: { type: Number, min: 0, max: 5 },
    q3Marks: { type: Number, min: 0, max: 5 },
    q4Marks: { type: Number, min: 0, max: 5 },
    q5Marks: { type: Number, min: 0, max: 5 },
    q6Marks: { type: Number, min: 0, max: 5 },
    totalMarks: { type: Number, min: 0, max: 30 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudentResult", StudentResultSchema);
