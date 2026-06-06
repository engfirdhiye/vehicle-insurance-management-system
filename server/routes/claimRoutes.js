const express = require("express");

const {
  createClaim,
  getClaims,
  getClaimById,
  updateClaim,
  deleteClaim,
} = require("../controllers/claimController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER", "CUSTOMER"),
  createClaim
);

router.get(
  "/",
  authMiddleware,
  getClaims
);

router.get(
  "/:id",
  authMiddleware,
  getClaimById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER"),
  updateClaim
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteClaim
);

module.exports = router;