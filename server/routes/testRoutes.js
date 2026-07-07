const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
    });
  }
);

router.get(
  "/customer",
  authMiddleware,
  roleMiddleware("CUSTOMER", "ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome Customer",
    });
  }
);

module.exports = router;