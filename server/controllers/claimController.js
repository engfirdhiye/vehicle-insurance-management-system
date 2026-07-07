const pool = require("../config/db");

const handleServerError = (res, error, message) => {
  console.error(error);
  return res.status(500).json({ message });
};

const createClaim = async (req, res) => {
  try {
    const {
      policy_id,
      claim_number,
      claim_date,
      description,
      amount,
      status,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO claims
      (policy_id, claim_number, claim_date, description, amount, status)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *`,
      [
        policy_id,
        claim_number,
        claim_date,
        description,
        amount,
        status || "PENDING",
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Claim could not be created.");
  }
};

const getClaims = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
      claims.*,
      policies.policy_number,
      vehicles.plate_number

      FROM claims

      JOIN policies
      ON claims.policy_id = policies.id

      JOIN vehicles
      ON policies.vehicle_id = vehicles.id

      ORDER BY claims.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    handleServerError(res, error, "Claims could not be loaded.");
  }
};

const getClaimById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM claims WHERE id=$1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Claim not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Claim could not be loaded.");
  }
};

const updateClaim = async (req, res) => {
  try {
    const {
      policy_id,
      claim_number,
      claim_date,
      description,
      amount,
      status,
    } = req.body;

    const result = await pool.query(
      `UPDATE claims
      SET policy_id=$1,
      claim_number=$2,
      claim_date=$3,
      description=$4,
      amount=$5,
      status=$6
      WHERE id=$7
      RETURNING *`,
      [
        policy_id,
        claim_number,
        claim_date,
        description,
        amount,
        status,
        req.params.id,
      ]
    );

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Claim could not be updated.");
  }
};

const deleteClaim = async (req, res) => {
  try {
    await pool.query(
      `DELETE FROM claims WHERE id=$1`,
      [req.params.id]
    );

    res.json({
      message: "Claim deleted successfully",
    });
  } catch (error) {
    handleServerError(res, error, "Claim could not be deleted.");
  }
};

module.exports = {
  createClaim,
  getClaims,
  getClaimById,
  updateClaim,
  deleteClaim,
};
