const customerService = require("../services/customerService");

exports.addCustomer = async (req, res) => {
  try {
    const { name, phone } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: "name and phone are required" });
    }
    const existing = await customerService.findByPhone(phone);
    if (existing) {
      return res.status(200).json({ status: "success", customer_id: String(existing.id) });
    }

    const customer = await customerService.create({ name, phone });
    res.status(201).json({ status: "success", customer_id: String(customer.id) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add customer" });
  }
};
