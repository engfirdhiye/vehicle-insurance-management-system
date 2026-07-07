const pool = require("../config/db");

const handleServerError = (res, error, message) => {
  console.error(error);
  return res.status(500).json({ message });
};

const createVehicle = async (req, res) => {
  try {
    const {
      customer_id,
      plate_number,
      chassis_number,
      engine_number,
      brand,
      model,
      vehicle_year,
      color,
      vehicle_type,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO vehicles 
      (customer_id, plate_number, chassis_number, engine_number, brand, model, vehicle_year, color, vehicle_type)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *`,
      [customer_id, plate_number, chassis_number, engine_number, brand, model, vehicle_year, color, vehicle_type]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Vehicle could not be created.");
  }
};

const getVehicles = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT vehicles.*, users.full_name AS owner_name
      FROM vehicles
      JOIN customers ON vehicles.customer_id = customers.id
      JOIN users ON customers.user_id = users.id
      ORDER BY vehicles.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    handleServerError(res, error, "Vehicles could not be loaded.");
  }
};

const getVehicleById = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM vehicles WHERE id=$1", [req.params.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Vehicle could not be loaded.");
  }
};

const updateVehicle = async (req, res) => {
  try {
    const {
      customer_id,
      plate_number,
      chassis_number,
      engine_number,
      brand,
      model,
      vehicle_year,
      color,
      vehicle_type,
    } = req.body;

    const result = await pool.query(
      `UPDATE vehicles 
       SET customer_id=$1, plate_number=$2, chassis_number=$3, engine_number=$4, brand=$5, model=$6, vehicle_year=$7, color=$8, vehicle_type=$9
       WHERE id=$10
       RETURNING *`,
      [customer_id, plate_number, chassis_number, engine_number, brand, model, vehicle_year, color, vehicle_type, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Vehicle could not be updated.");
  }
};

const deleteVehicle = async (req, res) => {
  try {
    await pool.query("DELETE FROM vehicles WHERE id=$1", [req.params.id]);
    res.json({ message: "Vehicle deleted successfully" });
  } catch (error) {
    handleServerError(res, error, "Vehicle could not be deleted.");
  }
};

module.exports = {
  createVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,
};
