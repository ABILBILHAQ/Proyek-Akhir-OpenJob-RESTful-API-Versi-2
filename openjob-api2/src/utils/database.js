const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool();

pool
  .connect()
  .then(() => console.log("--- Terhubung ke Database PostgreSQL ---"))
  .catch((err) => console.error("Database error:", err));

module.exports = pool;
