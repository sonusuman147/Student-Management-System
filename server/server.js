// server.js
// Entry point for the Express backend.

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/students");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check route - useful for confirming the server is up
app.get("/", (req, res) => {
  res.json({ message: "Student Management API is running" });
});

// Student routes
app.use("/students", studentRoutes);

// Fallback 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Generic error handler (catches anything unexpected)
app.use((err, req, res, next) => {
  console.error("Unexpected error:", err.message);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
