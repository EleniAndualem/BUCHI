const router = require("express").Router();
const adoptionController = require("../controllers/adoptionController");

router.post("/adopt", adoptionController.adopt);
router.get("/get_adoption_requests", adoptionController.getAdoptionRequests);

module.exports = router;
