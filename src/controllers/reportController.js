const reportService = require("../services/reportService");

exports.generateReport = async (req, res) => {
  try {
    const { from_date, to_date } = req.body;
    if (!from_date || !to_date) {
      return res.status(400).json({ error: "from_date and to_date are required" });
    }
    const report = await reportService.generate(from_date, to_date);
    res.json({ status: "success", data: report });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate report" });
  }
};
