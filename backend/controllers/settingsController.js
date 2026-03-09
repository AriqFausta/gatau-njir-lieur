const pool = require("../config/database");

// GET SETTINGS
exports.getSettings = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM site_settings LIMIT 1");
    res.json(rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET TEST (HEALTH CHECK)
exports.test = async (req, res) => {
  res.json({ message: "Backend is running!" });
};
