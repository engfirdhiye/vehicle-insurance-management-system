const express = require("express");

const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../controllers/paymentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER", "CUSTOMER"),
  createPayment
);

router.get(
  "/",
  authMiddleware,
  getPayments
);

router.get(
  "/:id",
  authMiddleware,
  getPaymentById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN", "OFFICER"),
  updatePayment
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deletePayment
);

module.exports = router;