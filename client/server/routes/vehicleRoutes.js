const express = require("express")

const pool = require("../config/db")

const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router()

// GET VEHICLES
router.get("/", authMiddleware, async (req, res) => {

  try {

    const vehicles = await pool.query(
      "SELECT * FROM vehicles ORDER BY id DESC"
    )

    res.json(vehicles.rows)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })
  }
})


// ADD VEHICLE
router.post("/", authMiddleware, async (req, res) => {

  try {

    const {
      customer_id,
      plate_number,
      vehicle_type,
      model,
      brand,
      year,
    } = req.body

    const vehicle = await pool.query(
      `INSERT INTO vehicles(
        customer_id,
        plate_number,
        vehicle_type,
        model,
        brand,
        year
      )
      VALUES($1,$2,$3,$4,$5,$6)
      RETURNING *`,
      [
        customer_id,
        plate_number,
        vehicle_type,
        model,
        brand,
        year,
      ]
    )

    res.status(201).json(vehicle.rows[0])

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })
  }
})

module.exports = router