const { pool } = require("../config/database");

exports.generate = async (startDate, endDate) => {
  const byType = await pool.query(
    "SELECT p.type, COUNT(*)::int as count FROM adoptions a JOIN pets p ON a.pet_id = p.id WHERE a.created_at BETWEEN $1 AND $2 GROUP BY p.type ORDER BY count DESC",
    [startDate, endDate]
  );

  const weekly = await pool.query(
    "SELECT date_trunc('week', a.created_at)::date as week_start, COUNT(*)::int as count FROM adoptions a WHERE a.created_at BETWEEN $1 AND $2 GROUP BY week_start ORDER BY week_start",
    [startDate, endDate]
  );

  const adopted_pet_types = byType.rows.reduce((acc, row) => {
    acc[row.type] = row.count;
    return acc;
  }, {});

  const weekly_adoption_requests = weekly.rows.reduce((acc, row) => {
    acc[row.week_start] = row.count;
    return acc;
  }, {});

  return {
    adopted_pet_types,
    weekly_adoption_requests
  };
};
