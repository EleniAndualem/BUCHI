const { pool } = require("../config/database");

exports.create = async ({ name, phone }) => {
  const result = await pool.query(
    "INSERT INTO customers (name, phone) VALUES ($1, $2) RETURNING *",
    [name, phone]
  );
  return result.rows[0];
};

exports.findByPhone = async (phone) => {
  const result = await pool.query("SELECT * FROM customers WHERE phone = $1", [phone]);
  return result.rows[0];
};

exports.findById = async (id) => {
  const result = await pool.query("SELECT * FROM customers WHERE id = $1", [id]);
  return result.rows[0];
};
