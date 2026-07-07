const pool = require("../config/db");

const getDashboardReport = async (req, res) => {
  try {
    const customers = await pool.query("SELECT COUNT(*) FROM customers");
    const vehicles = await pool.query("SELECT COUNT(*) FROM vehicles");
    const activePolicies = await pool.query(
      "SELECT COUNT(*) FROM policies WHERE status='ACTIVE'"
    );
    const pendingClaims = await pool.query(
      "SELECT COUNT(*) FROM claims WHERE status='PENDING'"
    );
    const totalPayments = await pool.query(
      "SELECT COALESCE(SUM(amount), 0) FROM payments WHERE status='PAID'"
    );

    res.json({
      total_customers: customers.rows[0].count,
      total_vehicles: vehicles.rows[0].count,
      active_policies: activePolicies.rows[0].count,
      pending_claims: pendingClaims.rows[0].count,
      total_payments: totalPayments.rows[0].coalesce,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Dashboard report could not be loaded." });
  }
};

module.exports = { getDashboardReport };
