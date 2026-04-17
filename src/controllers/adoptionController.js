const adoptionService = require("../services/adoptionService");
const customerService = require("../services/customerService");
const petService = require("../services/petService");

exports.adopt = async (req, res) => {
  try {
    const { customer_id, pet_id } = req.body;
    if (!customer_id || !pet_id) {
      return res.status(400).json({ error: "customer_id and pet_id are required" });
    }
    const customer = await customerService.findById(customer_id);
    if (!customer) return res.status(404).json({ error: "Customer not found" });

    const pet = await petService.findById(pet_id);
    if (!pet) return res.status(404).json({ error: "Pet not found" });

    const adoption = await adoptionService.create({ customer_id, pet_id });
    res.status(201).json({ status: "success", adoption_id: String(adoption.id) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create adoption" });
  }
};

exports.getAdoptionRequests = async (req, res) => {
  try {
    const { from_date, to_date } = req.query;
    if (!from_date || !to_date) {
      return res.status(400).json({ error: "from_date and to_date are required" });
    }
    const adoptions = await adoptionService.findByDateRange(from_date, to_date);
    const data = adoptions.map((adoption) => ({
      customer_id: String(adoption.customer_id),
      customer_phone: adoption.customer_phone,
      customer_name: adoption.customer_name,
      Pet_id: String(adoption.pet_id),
      type: adoption.type,
      gender: adoption.gender,
      size: adoption.size,
      age: adoption.age,
      good_with_children: adoption.good_with_children
    }));
    res.json({ status: "success", data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch adoption requests" });
  }
};
