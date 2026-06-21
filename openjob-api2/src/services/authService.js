const pool = require("../utils/database");

const addToken = async (token) => {
  await pool.query("INSERT INTO authentications (token) VALUES($1)", [token]);
};

const verifyToken = async (token) => {
  const result = await pool.query(
    "SELECT token FROM authentications WHERE token = $1",
    [token.trim()],
  );
  if (result.rows.length === 0) {
    const error = new Error("Refresh token tidak valid");
    error.statusCode = 400;
    throw error;
  }
};

const deleteToken = async (token) => {
  await pool.query("DELETE FROM authentications WHERE token = $1", [
    token.trim(),
  ]);
};

module.exports = { addToken, verifyToken, deleteToken };
