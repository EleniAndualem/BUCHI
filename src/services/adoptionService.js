const { pool } = require("../config/database");

exports.create = async ({ customer_id, pet_id }) => {
  const result = await pool.query(
    "INSERT INTO adoptions (customer_id, pet_id) VALUES ($1, $2) RETURNING *",
    [customer_id, pet_id]
  );
  return result.rows[0];
};

exports.findByDateRange = async (start, end) => {
  const result = await pool.query(
    `SELECT
      a.id AS adoption_id,
      a.customer_id,
      c.phone AS customer_phone,
      c.name AS customer_name,
      a.pet_id,
      p.type,
      p.gender,
      p.size,
      p.age,
      p.good_with_children
    FROM adoptions a
    JOIN customers c ON a.customer_id = c.id
    JOIN pets p ON a.pet_id = p.id
    WHERE a.created_at BETWEEN $1 AND $2
    ORDER BY a.created_at ASC`,
    [start, end]
  );
  return result.rows;
};
