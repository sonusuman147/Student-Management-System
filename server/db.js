// db.js
// Central place for the PostgreSQL connection.
// All other files should import "pool" from here instead of
// creating their own connections.

const { Pool } = require("pg");

// These values come from environment variables that are injected
// by docker-compose.yml (see the "server" service's "environment" block).
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "studentdb",
});

// Simple log so we know at startup whether the DB connection works.
pool.on("connect", () => {
  console.log("Connected to PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL error:", err.message);
});

module.exports = pool;
