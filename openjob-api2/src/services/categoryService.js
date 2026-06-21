const pool = require("../utils/database");
const { nanoid } = require("nanoid");

const addCategory = async ({ name }) => {
  const id = nanoid();
  await pool.query("INSERT INTO categories (id, name) VALUES ($1, $2)", [
    id,
    name,
  ]);
  return id;
};

const getAllCategories = async () => {
  const result = await pool.query("SELECT * FROM categories");
  return result.rows;
};

const getCategoryById = async (id) => {
  const result = await pool.query("SELECT * FROM categories WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
};

const updateCategory = async (id, { name }) => {
  const result = await pool.query(
    "UPDATE categories SET name = $1 WHERE id = $2 RETURNING id",
    [name, id],
  );
  return result.rows[0] || null;
};

const deleteCategory = async (id) => {
  const result = await pool.query(
    "DELETE FROM categories WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rows[0] || null;
};

module.exports = {
  addCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
