const pool = require("../utils/database");
const { nanoid } = require("nanoid");
const redis = require("../config/redis");

const CACHE_TTL = 3600;

const addCompany = async ({ name, location, description, logo }) => {
  const id = nanoid();
  await pool.query(
    "INSERT INTO companies (id, name, location, description, logo) VALUES ($1, $2, $3, $4, $5)",
    [id, name, location || null, description || null, logo || null],
  );
  return id;
};

const getAllCompanies = async () => {
  const result = await pool.query("SELECT * FROM companies");
  return result.rows;
};

const getCompanyById = async (id) => {
  const cacheKey = `company:${id}`;
  try {
    const cached = await redis.get(cacheKey);
    if (cached) return { data: JSON.parse(cached), fromCache: true };
  } catch (e) {}
  const result = await pool.query("SELECT * FROM companies WHERE id = $1", [
    id,
  ]);
  const company = result.rows[0] || null;
  if (company) {
    try {
      await redis.setEx(cacheKey, CACHE_TTL, JSON.stringify(company));
    } catch (e) {}
  }
  return { data: company, fromCache: false };
};

const updateCompany = async (id, { name, location, description, logo }) => {
  const result = await pool.query(
    "UPDATE companies SET name = COALESCE($1, name), location = COALESCE($2, location), description = COALESCE($3, description), logo = COALESCE($4, logo) WHERE id = $5 RETURNING *",
    [name || null, location || null, description || null, logo || null, id],
  );
  try {
    await redis.del(`company:${id}`);
  } catch (e) {}
  return result.rows[0] || null;
};

const deleteCompany = async (id) => {
  const result = await pool.query(
    "DELETE FROM companies WHERE id = $1 RETURNING id",
    [id],
  );
  try {
    await redis.del(`company:${id}`);
  } catch (e) {}
  return result.rows[0] || null;
};

module.exports = {
  addCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
