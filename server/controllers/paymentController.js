const pool = require("../config/db");

const handleServerError = (res, error, message) => {
  console.error(error);
  return res.status(500).json({ message });
};

const createPayment = async (req, res) => {
  try {
    const {
      policy_id,
      receipt_number,
      amount,
      payment_method,
      status,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO payments
      (policy_id, receipt_number, amount, payment_method, status)
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *`,
      [
        policy_id,
        receipt_number,
        amount,
        payment_method,
        status || "PAID",
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Payment could not be created.");
  }
};

const getPayments = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
      payments.*,
      policies.policy_number,
      vehicles.plate_number

      FROM payments

      JOIN policies
      ON payments.policy_id = policies.id

      JOIN vehicles
      ON policies.vehicle_id = vehicles.id

      ORDER BY payments.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    handleServerError(res, error, "Payments could not be loaded.");
  }
};

const getPaymentById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM payments WHERE id=$1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Payment not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Payment could not be loaded.");
  }
};

const updatePayment = async (req, res) => {
  try {
    const {
      policy_id,
      receipt_number,
      amount,
      payment_method,
      status,
    } = req.body;

    const result = await pool.query(
      `UPDATE payments
      SET policy_id=$1,
      receipt_number=$2,
      amount=$3,
      payment_method=$4,
      status=$5
      WHERE id=$6
      RETURNING *`,
      [
        policy_id,
        receipt_number,
        amount,
        payment_method,
        status,
        req.params.id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Payment could not be updated.");
  }
};

const deletePayment = async (req, res) => {
  try {
    await pool.query(
      `DELETE FROM payments WHERE id=$1`,
      [req.params.id]
    );

    res.json({
      message: "Payment deleted successfully",
    });
  } catch (error) {
    handleServerError(res, error, "Payment could not be deleted.");
  }
};

module.exports = {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
};
