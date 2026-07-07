const express = require("express")
const pool = require("../config/db")

const router = express.Router()

router.get("/stats", async (req, res) => {

  try {

    const customers = await pool.query(
      "SELECT COUNT(*) FROM users WHERE role='customer'"
    )

    const vehicles = await pool.query(
      "SELECT COUNT(*) FROM vehicles"
    )

    const policies = await pool.query(
      "SELECT COUNT(*) FROM policies"
    )

    const claims = await pool.query(
      "SELECT COUNT(*) FROM claims"
    )

    res.json({
      customers: customers.rows[0].count,
      vehicles: vehicles.rows[0].count,
      policies: policies.rows[0].count,
      claims: claims.rows[0].count,
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })
  }

})

module.exports = router