const express = require("express");

const {
  createVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicleController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware("ADMIN", "OFFICER", "CUSTOMER"), createVehicle);
router.get("/", authMiddleware, getVehicles);
router.get("/:id", authMiddleware, getVehicleById);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN", "OFFICER"), updateVehicle);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), deleteVehicle);

module.exports = router;