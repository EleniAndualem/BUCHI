const router = require("express").Router();
const customerController = require("../controllers/customerController");

router.post("/add_customer", customerController.addCustomer);

module.exports = router;
