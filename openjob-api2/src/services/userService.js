const pool = require("../utils/database");
const bcrypt = require("bcrypt");
const { nanoid } = require("nanoid");
const redis = require("../config/redis");

const CACHE_TTL = 3600;

const addUser = async ({ name, email, password, role }) => {
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [
    email,
  ]);
  if (existing.rows.length > 0) {
    const error = new Error("Email sudah terdaftar");
    error.statusCode = 400;
    throw error;
  }
  const id = nanoid();
  const hashedPassword = await bcrypt.hash(password, 10);
  await pool.query(
    "INSERT INTO users (id, username, fullname, email, password, role) VALUES ($1, $2, $3, $4, $5, $6)",
    [id, name, name, email, hashedPassword, role || "user"],
  );
  return id;
};

const getUserById = async (id) => {
  const cacheKey = `user:${id}`;
  try {
    const cached = await redis.get(cacheKey);
    if (cached) return { data: JSON.parse(cached), fromCache: true };
  } catch (e) {}
  const result = await pool.query(
    "SELECT id, username, fullname, email, role FROM users WHERE id = $1",
    [id],
  );
  const user = result.rows[0] || null;
  if (user) {
    try {
      await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(user));
    } catch (e) {}
  }
  return { data: user, fromCache: false };
};

const updateUser = async (id) => {
  try {
    await redis.del(`user:${id}`);
  } catch (e) {}
};

const verifyUser = async (email, password) => {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  if (result.rows.length === 0) {
    const error = new Error("Email atau password salah");
    error.statusCode = 401;
    throw error;
  }
  const user = result.rows[0];
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error("Email atau password salah");
    error.statusCode = 401;
    throw error;
  }
  return user;
};

module.exports = { addUser, getUserById, updateUser, verifyUser };
