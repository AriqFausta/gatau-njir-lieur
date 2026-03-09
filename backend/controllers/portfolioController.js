const pool = require("../config/database");

// GET PORTFOLIO
exports.getPortfolio = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM portfolio");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD PORTFOLIO (ADMIN)
exports.addPortfolio = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    await pool.query("INSERT INTO portfolio (title, description, category) VALUES (?, ?, ?)", [title, description, category]);
    res.json({ message: "Portfolio added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE PORTFOLIO (ADMIN)
exports.updatePortfolio = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    await pool.query("UPDATE portfolio SET title=?, description=?, category=? WHERE id=?", [title, description, category, req.params.id]);
    res.json({ message: "Portfolio updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE PORTFOLIO (ADMIN)
exports.deletePortfolio = async (req, res) => {
  try {
    await pool.query("DELETE FROM portfolio WHERE id=?", [req.params.id]);
    res.json({ message: "Portfolio deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
