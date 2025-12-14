const express = require("express");
const router = express.Router();
const {
  getMyVehicles,
  addVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");
const protect = require("../middleware/authMiddleware");

// Protect all routes and restrict to 'owner' or 'admin'
router.get("/my-vehicles", protect(["owner"]), getMyVehicles);
router.post("/", protect(["owner"]), addVehicle);
router.delete("/:id", protect(["owner", "admin"]), deleteVehicle);

module.exports = router;
