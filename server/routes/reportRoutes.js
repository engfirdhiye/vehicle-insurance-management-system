const express = require("express");
const { getDashboardReport } = require("../controllers/reportController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER"),
  getDashboardReport
);

module.exports = router;