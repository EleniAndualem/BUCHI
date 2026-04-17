const router = require("express").Router();
const reportController = require("../controllers/reportController");

router.post("/generate_report", reportController.generateReport);

module.exports = router;
