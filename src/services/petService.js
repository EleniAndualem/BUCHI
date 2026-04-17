const { pool } = require("../config/database");

exports.create = async ({ type, gender, size, age, good_with_children, photos }) => {
  const result = await pool.query(
    "INSERT INTO pets (type, gender, size, age, good_with_children, photos) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
    [type, gender, size, age, good_with_children, photos]
  );
  return result.rows[0];
};

exports.findById = async (id) => {
  const result = await pool.query("SELECT * FROM pets WHERE id = $1", [id]);
  return result.rows[0];
};

exports.search = async (filters) => {
  let query = "SELECT * FROM pets WHERE 1=1";
  const params = [];
  if (filters.types?.length) {
    params.push(filters.types.map((value) => String(value).toLowerCase()));
    query += ` AND LOWER(type) = ANY($${params.length})`;
  }
  if (filters.genders?.length) {
    params.push(filters.genders.map((value) => String(value).toLowerCase()));
    query += ` AND LOWER(gender) = ANY($${params.length})`;
  }
  if (filters.sizes?.length) {
    params.push(filters.sizes.map((value) => String(value).toLowerCase()));
    query += ` AND LOWER(size) = ANY($${params.length})`;
  }
  if (filters.ages?.length) {
    params.push(filters.ages.map((value) => String(value).toLowerCase()));
    query += ` AND LOWER(age) = ANY($${params.length})`;
  }
  if (typeof filters.good_with_children === "boolean") {
    params.push(filters.good_with_children);
    query += ` AND good_with_children = $${params.length}`;
  }
  query += " ORDER BY created_at DESC";
  if (filters.limit) {
    params.push(filters.limit);
    query += ` LIMIT $${params.length}`;
  }
  const result = await pool.query(query, params);
  return result.rows;
};
