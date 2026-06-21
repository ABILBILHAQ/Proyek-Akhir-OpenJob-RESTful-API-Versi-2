const { Pool } = require("pg");
require("dotenv").config();

// Pastikan kuncinya sama persis dengan yang ada di .env
const db = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

console.log(
  "Debug DB_PASSWORD:",
  process.env.DB_PASSWORD ? "Password ditemukan" : "PASSWORD KOSONG",
);

const checkConnection = async () => {
  try {
    const res = await db.query("SELECT current_database(), current_user");
    console.log("--- INFORMASI DATABASE ---");
    console.log("Nama Database yang terhubung:", res.rows[0].current_database);
    console.log("User Database:", res.rows[0].current_user);
    console.log("--------------------------");
  } catch (err) {
    console.error("Gagal konek ke database:", err.message);
  }
};

checkConnection();

module.exports = db;
