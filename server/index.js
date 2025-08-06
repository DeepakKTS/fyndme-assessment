// server/index.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const app = express();
const PORT = process.env.PORT || 4000;

// Enable CORS for all routes
app.use(cors());

// Endpoint to serve parsed CSV data
app.get("/api/data", (req, res) => {
  const results = [];
  const csvPath = path.join(__dirname, "data", "data.csv");

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on("data", (row) => results.push(row))
    .on("end", () => {
      // Send JSON array of rows
      res.json(results);
    })
    .on("error", (err) => {
      console.error("CSV parse error:", err);
      res.status(500).json({ error: "Failed to read CSV" });
    });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 API running at http://localhost:${PORT}/api/data`);
});
