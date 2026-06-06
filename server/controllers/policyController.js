const pool = require("../config/db");

const handleServerError = (res, error, message) => {
  console.error(error);
  return res.status(500).json({ message });
};

const createPolicy = async (req, res) => {
  try {
    const {
      vehicle_id,
      policy_number,
      insurance_type,
      start_date,
      end_date,
      premium_amount,
      status,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO policies
      (vehicle_id, policy_number, insurance_type, start_date, end_date, premium_amount, status)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [
        vehicle_id,
        policy_number,
        insurance_type,
        start_date,
        end_date,
        premium_amount,
        status || "ACTIVE",
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Policy could not be created.");
  }
};

const getPolicies = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
      policies.*,
      vehicles.plate_number,
      users.full_name AS owner_name

      FROM policies

      JOIN vehicles
      ON policies.vehicle_id = vehicles.id

      JOIN customers
      ON vehicles.customer_id = customers.id

      JOIN users
      ON customers.user_id = users.id

      ORDER BY policies.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    handleServerError(res, error, "Policies could not be loaded.");
  }
};

const getPolicyById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM policies WHERE id=$1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Policy not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Policy could not be loaded.");
  }
};

const updatePolicy = async (req, res) => {
  try {
    const {
      vehicle_id,
      policy_number,
      insurance_type,
      start_date,
      end_date,
      premium_amount,
      status,
    } = req.body;

    const result = await pool.query(
      `UPDATE policies
      SET vehicle_id=$1,
      policy_number=$2,
      insurance_type=$3,
      start_date=$4,
      end_date=$5,
      premium_amount=$6,
      status=$7
      WHERE id=$8
      RETURNING *`,
      [
        vehicle_id,
        policy_number,
        insurance_type,
        start_date,
        end_date,
        premium_amount,
        status,
        req.params.id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Policy could not be updated.");
  }
};

const deletePolicy = async (req, res) => {
  try {
    await pool.query(
      `DELETE FROM policies WHERE id=$1`,
      [req.params.id]
    );

    res.json({
      message: "Policy deleted successfully",
    });
  } catch (error) {
    handleServerError(res, error, "Policy could not be deleted.");
  }
};

module.exports = {
  createPolicy,
  getPolicies,
  getPolicyById,
  updatePolicy,
  deletePolicy,
};
