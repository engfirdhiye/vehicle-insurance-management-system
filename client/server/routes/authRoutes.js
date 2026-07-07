const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const pool = require("../config/db")

const router = express.Router()

// REGISTER
router.post("/register", async (req, res) => {

  try {

    const { full_name, email, password, role } = req.body

    // Check if user exists
    const userExists = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    )

    if (userExists.rows.length > 0) {
      return res.status(400).json({
        message: "User already exists"
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Insert user
    const newUser = await pool.query(
      `INSERT INTO users(full_name,email,password,role)
       VALUES($1,$2,$3,$4)
       RETURNING *`,
      [
        full_name,
        email,
        hashedPassword,
        role || "customer"
      ]
    )

    res.status(201).json({
      message: "User registered successfully",
      user: newUser.rows[0]
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })
  }

})


// LOGIN
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body

    // Find user
    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(400).json({
        message: "Invalid credentials"
      })
    }

    const user = result.rows[0]

    // Compare password
    const validPassword = await bcrypt.compare(
      password,
      user.password
    )

    if (!validPassword) {
      return res.status(400).json({
        message: "Invalid credentials"
      })
    }

    // Create token
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    // Response
    res.json({
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      }
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })
  }

})

module.exports = router