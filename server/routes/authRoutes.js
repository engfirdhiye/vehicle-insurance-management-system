const express = require("express");
const { body } = require("express-validator");
const { register, login } = require("../controllers/authController");

const router = express.Router();

const roles = ["ADMIN", "OFFICER", "CUSTOMER"];

router.post(
  "/register",
  [
    body("full_name")
      .trim()
      .notEmpty()
      .withMessage("Full name is required."),
    body("email")
      .trim()
      .isEmail()
      .withMessage("A valid email is required.")
      .normalizeEmail(),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters."),
    body("role")
      .optional()
      .isIn(roles)
      .withMessage("Role must be ADMIN, OFFICER, or CUSTOMER."),
  ],
  register
);

router.post(
  "/login",
  [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required.")
      .isEmail()
      .withMessage("A valid email is required.")
      .normalizeEmail(),
    body("password")
      .notEmpty()
      .withMessage("Password is required."),
  ],
  login
);

module.exports = router;
