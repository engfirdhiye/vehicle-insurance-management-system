const pool = require("../config/db");

const handleServerError = (res, error, message) => {
  console.error(error);
  return res.status(500).json({ message });
};

const uploadDocument = async (req, res) => {
  try {
    const { customer_id, policy_id, claim_id, document_type } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Document file is required.",
      });
    }

    const fileName = req.file.filename;
    const filePath = `/uploads/${fileName}`;

    const result = await pool.query(
      `INSERT INTO documents
      (customer_id, policy_id, claim_id, document_type, file_name, file_path)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *`,
      [customer_id, policy_id || null, claim_id || null, document_type, fileName, filePath]
    );

    res.status(201).json({
      message: "Document uploaded successfully",
      document: result.rows[0],
    });
  } catch (error) {
    handleServerError(res, error, "Document could not be uploaded.");
  }
};

const getDocuments = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM documents
      ORDER BY id DESC
    `);

    res.json(result.rows);
  } catch (error) {
    handleServerError(res, error, "Documents could not be loaded.");
  }
};

const deleteDocument = async (req, res) => {
  try {
    await pool.query("DELETE FROM documents WHERE id=$1", [req.params.id]);

    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    handleServerError(res, error, "Document could not be deleted.");
  }
};

module.exports = {
  uploadDocument,
  getDocuments,
  deleteDocument,
};
