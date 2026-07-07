const express = require("express")
const bcrypt = require("bcrypt")
const pool = require("../config/db")

const authMiddleware = require("../middleware/authMiddleware")
const adminMiddleware = require("../middleware/adminMiddleware")

const router = express.Router()

// GET ALL CUSTOMERS
router.get(
  "/",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      const customers = await pool.query(
        "SELECT id, full_name, email, role FROM users WHERE role='customer' ORDER BY id DESC"
      )

      res.json(customers.rows)

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: "Server Error"
      })
    }
})


// ADD CUSTOMER
router.post(
  "/",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      const { full_name, email, password } = req.body

      const hashedPassword = await bcrypt.hash(password, 10)

      const newCustomer = await pool.query(
        `INSERT INTO users(full_name,email,password,role)
         VALUES($1,$2,$3,$4)
         RETURNING id, full_name, email, role`,
        [
          full_name,
          email,
          hashedPassword,
          "customer"
        ]
      )

      res.status(201).json(newCustomer.rows[0])

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: "Server Error"
      })
    }
})


// UPDATE CUSTOMER
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      const { id } = req.params

      const { full_name, email } = req.body

      const updatedCustomer = await pool.query(
        `UPDATE users
         SET full_name=$1, email=$2
         WHERE id=$3
         RETURNING id, full_name, email, role`,
        [full_name, email, id]
      )

      res.json(updatedCustomer.rows[0])

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: "Server Error"
      })
    }
})


// DELETE CUSTOMER
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,

  async (req, res) => {

    try {

      const { id } = req.params

      await pool.query(
        "DELETE FROM users WHERE id=$1",
        [id]
      )

      res.json({
        message: "Customer deleted"
      })

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: "Server Error"
      })
    }
})

module.exports = router