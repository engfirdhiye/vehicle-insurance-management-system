const express = require("express");

const {
  createPolicy,
  getPolicies,
  getPolicyById,
  updatePolicy,
  deletePolicy,
} = require("../controllers/policyController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER"),
  createPolicy
);

router.get(
  "/",
  authMiddleware,
  getPolicies
);

router.get(
  "/:id",
  authMiddleware,
  getPolicyById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER"),
  updatePolicy
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deletePolicy
);

module.exports = router;