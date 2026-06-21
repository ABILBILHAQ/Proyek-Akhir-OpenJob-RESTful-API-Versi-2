const pool = require("../utils/database");
const { nanoid } = require("nanoid");
const redis = require("../config/redis");

const CACHE_TTL = 3600;

const addBookmark = async ({ user_id, job_id }) => {
  const id = nanoid();
  await pool.query(
    "INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3)",
    [id, user_id, job_id],
  );
  try {
    await redis.del(`bookmarks:user:${user_id}`);
  } catch (e) {}
  return id;
};

const getAllBookmarksByUser = async (userId) => {
  const cacheKey = `bookmarks:user:${userId}`;
  try {
    const cached = await redis.get(cacheKey);
    if (cached) return { data: JSON.parse(cached), fromCache: true };
  } catch (e) {}
  const result = await pool.query(
    `SELECT b.id, b.user_id, b.job_id,
            j.company_id, j.category_id, j.title, j.description,
            j.job_type, j.experience_level, j.location_type, j.location_city,
            j.salary_min, j.salary_max, j.is_salary_visible, j.status,
            j.user_id as job_user_id,
            c.name as company_name,
            cat.name as category_name
     FROM bookmarks b
     JOIN jobs j ON b.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE b.user_id = $1`,
    [userId],
  );
  try {
    await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(result.rows));
  } catch (e) {}
  return { data: result.rows, fromCache: false };
};
const getBookmarkById = async (id) => {
  const result = await pool.query("SELECT * FROM bookmarks WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
};

const deleteBookmarkByUserAndJob = async (userId, jobId) => {
  const result = await pool.query(
    "DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id",
    [userId, jobId],
  );
  try {
    await redis.del(`bookmarks:user:${userId}`);
  } catch (e) {}
  return result.rows[0] || null;
};

module.exports = {
  addBookmark,
  getAllBookmarksByUser,
  getBookmarkById,
  deleteBookmarkByUserAndJob,
};
