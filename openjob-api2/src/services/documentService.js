const pool = require("../utils/database");
const { nanoid } = require("nanoid");

const addDocument = async ({
  user_id,
  filename,
  original_name,
  file_path,
  file_size,
  mime_type,
}) => {
  const id = nanoid();
  await pool.query(
    "INSERT INTO documents (id, user_id, filename, original_name, file_path, file_size, mime_type) VALUES ($1,$2,$3,$4,$5,$6,$7)",
    [id, user_id, filename, original_name, file_path, file_size, mime_type],
  );
  return id;
};

const getAllDocuments = async () => {
  const result = await pool.query("SELECT * FROM documents");
  return result.rows;
};

const getDocumentById = async (id) => {
  const result = await pool.query("SELECT * FROM documents WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
};

const deleteDocument = async (id) => {
  const result = await pool.query(
    "DELETE FROM documents WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rows[0] || null;
};

module.exports = {
  addDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument,
};
