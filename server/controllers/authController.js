const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");

const getValidationErrors = (req) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return null;
  }

  return errors.array().map((error) => ({
    field: error.path,
    message: error.msg,
  }));
};

const register = async (req, res) => {
  try {
    const validationErrors = getValidationErrors(req);

    if (validationErrors) {
      return res.status(400).json({
        message: "Validation failed.",
        errors: validationErrors,
      });
    }

    const { full_name, email, password, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (full_name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, role`,
      [full_name, email, hashedPassword, role || "CUSTOMER"]
    );

    res.status(201).json({
      message: "User registered successfully",
      user: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    console.error(error);
    res.status(500).json({ message: "Registration failed. Please try again later." });
  }
};

const login = async (req, res) => {
  try {
    const validationErrors = getValidationErrors(req);

    if (validationErrors) {
      return res.status(400).json({
        message: "Validation failed.",
        errors: validationErrors,
      });
    }

    const { email, password } = req.body;

    const result = await pool.query("SELECT * FROM users WHERE email=$1", [email]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not configured.");
      return res.status(500).json({ message: "Login failed. Please try again later." });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed. Please try again later." });
  }
};

module.exports = { register, login };
