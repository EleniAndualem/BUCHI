const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const petController = require("../controllers/petController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, fileFilter: (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp/;
  cb(null, allowed.test(path.extname(file.originalname).toLowerCase()));
}});

router.post("/create_pet", upload.array("photos", 5), petController.createPet);
router.get("/get_pets", petController.getPets);

module.exports = router;
