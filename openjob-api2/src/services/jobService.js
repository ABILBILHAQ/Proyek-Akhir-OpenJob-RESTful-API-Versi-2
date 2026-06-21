const pool = require("../utils/database");
const { nanoid } = require("nanoid");

const addJob = async ({
  user_id,
  company_id,
  category_id,
  title,
  description,
  job_type,
  experience_level,
  location_type,
  location_city,
  salary_min,
  salary_max,
  is_salary_visible,
  status,
}) => {
  const id = nanoid();
  await pool.query(
    `INSERT INTO jobs (id, user_id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
    [
      id,
      user_id || null,
      company_id,
      category_id,
      title,
      description,
      job_type || null,
      experience_level || null,
      location_type || null,
      location_city || null,
      salary_min || null,
      salary_max || null,
      is_salary_visible ?? null,
      status || "open",
    ],
  );
  return id;
};

const getAllJobs = async (query = {}) => {
  const title = query.title;
  const companyName = query["company-name"];
  let sql = `SELECT j.id, j.company_id, j.category_id, j.title, j.description, 
             j.job_type, j.experience_level, j.location_type, j.location_city,
             j.salary_min, j.salary_max, j.is_salary_visible, j.status
             FROM jobs j 
             LEFT JOIN companies c ON j.company_id = c.id 
             LEFT JOIN categories cat ON j.category_id = cat.id 
             WHERE 1=1`;
  const params = [];

  if (title) {
    params.push(`%${title}%`);
    sql += ` AND j.title ILIKE $${params.length}`;
  }
  if (companyName) {
    params.push(`%${companyName}%`);
    sql += ` AND c.name ILIKE $${params.length}`;
  }

  const result = await pool.query(sql, params);
  return result.rows;
};

const getJobById = async (id) => {
  const result = await pool.query(
    `SELECT j.*, c.name as company_name, cat.name as category_name 
     FROM jobs j 
     LEFT JOIN companies c ON j.company_id = c.id 
     LEFT JOIN categories cat ON j.category_id = cat.id 
     WHERE j.id = $1`,
    [id],
  );
  return result.rows[0] || null;
};

const getJobsByCompanyId = async (companyId) => {
  const result = await pool.query("SELECT * FROM jobs WHERE company_id = $1", [
    companyId,
  ]);
  return result.rows;
};

const getJobsByCategoryId = async (categoryId) => {
  const result = await pool.query("SELECT * FROM jobs WHERE category_id = $1", [
    categoryId,
  ]);
  return result.rows;
};

const updateJob = async (id, fields) => {
  const allowed = [
    "title",
    "description",
    "job_type",
    "experience_level",
    "location_type",
    "location_city",
    "salary_min",
    "salary_max",
    "is_salary_visible",
    "status",
  ];
  const updates = [];
  const params = [];

  for (const key of allowed) {
    if (fields[key] !== undefined) {
      params.push(fields[key]);
      updates.push(`${key} = $${params.length}`);
    }
  }

  if (updates.length === 0) return null;

  params.push(id);
  const result = await pool.query(
    `UPDATE jobs SET ${updates.join(", ")} WHERE id = $${params.length} RETURNING id`,
    params,
  );
  return result.rows[0] || null;
};

const deleteJob = async (id) => {
  const result = await pool.query(
    "DELETE FROM jobs WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rows[0] || null;
};

module.exports = {
  addJob,
  getAllJobs,
  getJobById,
  getJobsByCompanyId,
  getJobsByCategoryId,
  updateJob,
  deleteJob,
};
