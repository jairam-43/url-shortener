require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.log("Failed:", err.message));

const urlSchema = new mongoose.Schema({
  originalUrl: String,
  shortCode: String,
  clicks: { type: Number, default: 0 }
});

const Url = mongoose.model("Url", urlSchema);

app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = Math.random().toString(36).substring(2, 8);
  const newUrl = new Url({ originalUrl, shortCode });
  await newUrl.save();
  res.status(201).json({
    originalUrl,
    shortCode,
    shortUrl: `http://localhost:3000/${shortCode}`
  });
});

app.get("/stats/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).json({ message: "URL not found" });
  res.json({ originalUrl: url.originalUrl, shortCode: url.shortCode, clicks: url.clicks });
});

app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).json({ message: "URL not found" });
  url.clicks++;
  await url.save();
  res.redirect(url.originalUrl);
});

app.listen(3000, () => console.log("Server running on port 3000"));