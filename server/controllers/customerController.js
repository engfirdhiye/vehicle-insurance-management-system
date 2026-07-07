const pool = require("../config/db");
const bcrypt = require("bcryptjs");

const handleServerError = (res, error, message) => {
  console.error(error);
  return res.status(500).json({ message });
};

const createCustomer = async (req, res) => {
  try {
    const { user_id, phone, address, national_id } = req.body;

    const result = await pool.query(
      `INSERT INTO customers 
      (user_id, phone, address, national_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [user_id, phone, address, national_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Customer could not be created.");
  }
};

const getCustomers = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT customers.*, users.full_name, users.email
      FROM customers
      JOIN users ON customers.user_id = users.id
      ORDER BY customers.id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    handleServerError(res, error, "Customers could not be loaded.");
  }
};

const getCustomerById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT customers.*, users.full_name, users.email
      FROM customers
      JOIN users ON customers.user_id = users.id
      WHERE customers.id=$1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    handleServerError(res, error, "Customer could not be loaded.");
  }
};

const updateCustomer = async (req, res) => {
  try {
    const { user_id, full_name, email, password, phone, address, national_id } = req.body;

    await pool.query("BEGIN");

    const existingCustomer = await pool.query(
      `SELECT user_id FROM customers WHERE id=$1`,
      [req.params.id]
    );

    if (existingCustomer.rows.length === 0) {
      await pool.query("ROLLBACK");
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const customerUserId = user_id || existingCustomer.rows[0].user_id;
    const userUpdates = [];
    const userValues = [];

    if (full_name !== undefined) {
      userValues.push(full_name);
      userUpdates.push(`full_name=$${userValues.length}`);
    }

    if (email !== undefined) {
      userValues.push(email);
      userUpdates.push(`email=$${userValues.length}`);
    }

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      userValues.push(hashedPassword);
      userUpdates.push(`password=$${userValues.length}`);
    }

    if (userUpdates.length > 0) {
      userValues.push(customerUserId);
      await pool.query(
        `UPDATE users
        SET ${userUpdates.join(", ")}
        WHERE id=$${userValues.length}`,
        userValues
      );
    }

    const result = await pool.query(
      `UPDATE customers
      SET user_id=$1, phone=$2, address=$3, national_id=$4
      WHERE id=$5
      RETURNING *`,
      [customerUserId, phone, address, national_id, req.params.id]
    );

    await pool.query("COMMIT");
    res.json(result.rows[0]);
  } catch (error) {
    await pool.query("ROLLBACK");
    handleServerError(res, error, "Customer could not be updated.");
  }
};

const deleteCustomer = async (req, res) => {
  try {
    await pool.query(
      `DELETE FROM customers WHERE id=$1`,
      [req.params.id]
    );

    res.json({
      message: "Customer deleted successfully",
    });
  } catch (error) {
    handleServerError(res, error, "Customer could not be deleted.");
  }
};

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
