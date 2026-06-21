const pool = require("../utils/database");
const { nanoid } = require("nanoid");
const redis = require("../config/redis");

const CACHE_TTL = 3600;

const addApplication = async ({ user_id, job_id, status }) => {
  const existing = await pool.query(
    "SELECT id FROM applications WHERE user_id = $1 AND job_id = $2",
    [user_id, job_id],
  );
  if (existing.rows.length > 0) {
    const error = new Error("Anda sudah melamar pekerjaan ini");
    error.statusCode = 400;
    throw error;
  }
  const id = nanoid();
  await pool.query(
    "INSERT INTO applications (id, user_id, job_id, status) VALUES ($1, $2, $3, $4)",
    [id, user_id, job_id, status || "pending"],
  );
  try {
    await redis.del(`applications:user:${user_id}`);
    await redis.del(`applications:job:${job_id}`);
  } catch (e) {}
  return id;
};

const getAllApplications = async () => {
  const result = await pool.query(
    `SELECT a.id, a.user_id, a.job_id, a.status, a.applied_at,
            u.email as applicant_email, u.fullname as applicant_name,
            j.title as job_title, j.company_id, j.location_city, j.job_type,
            j.experience_level, j.salary_min
     FROM applications a
     JOIN users u ON a.user_id = u.id
     JOIN jobs j ON a.job_id = j.id`,
  );
  return result.rows;
};

const getApplicationById = async (id) => {
  const cacheKey = `application:${id}`;
  try {
    const cached = await redis.get(cacheKey);
    if (cached) return { data: JSON.parse(cached), fromCache: true };
  } catch (e) {}
  const result = await pool.query("SELECT * FROM applications WHERE id = $1", [
    id,
  ]);
  const app = result.rows[0] || null;
  if (app) {
    try {
      await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(app));
    } catch (e) {}
  }
  return { data: app, fromCache: false };
};

const getApplicationsByUserId = async (userId) => {
  const cacheKey = `applications:user:${userId}`;
  try {
    const cached = await redis.get(cacheKey);
    if (cached) return { data: JSON.parse(cached), fromCache: true };
  } catch (e) {}
  const result = await pool.query(
    `SELECT a.id, a.user_id, a.job_id, a.status, a.applied_at,
            j.company_id, j.category_id, j.title, j.description,
            j.job_type, j.experience_level, j.location_type, j.location_city,
            j.salary_min, j.salary_max
     FROM applications a
     JOIN jobs j ON a.job_id = j.id
     WHERE a.user_id = $1`,
    [userId],
  );
  try {
    await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(result.rows));
  } catch (e) {}
  return { data: result.rows, fromCache: false };
};
const getApplicationsByJobId = async (jobId) => {
  const cacheKey = `applications:job:${jobId}`;
  try {
    const cached = await redis.get(cacheKey);
    if (cached) return { data: JSON.parse(cached), fromCache: true };
  } catch (e) {}
  const result = await pool.query(
    "SELECT * FROM applications WHERE job_id = $1",
    [jobId],
  );
  try {
    await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(result.rows));
  } catch (e) {}
  return { data: result.rows, fromCache: false };
};

const updateApplicationStatus = async (id, { status }) => {
  const result = await pool.query(
    "UPDATE applications SET status = $1 WHERE id = $2 RETURNING *",
    [status, id],
  );
  const app = result.rows[0] || null;
  if (app) {
    try {
      await redis.del(`application:${id}`);
      await redis.del(`applications:user:${app.user_id}`);
      await redis.del(`applications:job:${app.job_id}`);
    } catch (e) {}
  }
  return app;
};

const deleteApplication = async (id) => {
  const appResult = await pool.query(
    "SELECT * FROM applications WHERE id = $1",
    [id],
  );
  const app = appResult.rows[0];
  const result = await pool.query(
    "DELETE FROM applications WHERE id = $1 RETURNING id",
    [id],
  );
  if (app) {
    try {
      await redis.del(`application:${id}`);
      await redis.del(`applications:user:${app.user_id}`);
      await redis.del(`applications:job:${app.job_id}`);
    } catch (e) {}
  }
  return result.rows[0] || null;
};

module.exports = {
  addApplication,
  getAllApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  updateApplicationStatus,
  deleteApplication,
};
