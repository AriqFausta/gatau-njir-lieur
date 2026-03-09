const pool = require("../config/database");

exports.getServices = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM services");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addService = async (req, res) => {
  try {
    const { name, description } = req.body;
    await pool.query("INSERT INTO services (name, description) VALUES (?, ?)", [name, description]);
    res.json({ message: "Service added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { name, description } = req.body;
    await pool.query("UPDATE services SET name=?, description=? WHERE id=?", [name, description, req.params.id]);
    res.json({ message: "Service updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteService = async (req, res) => {
  try {
    await pool.query("DELETE FROM services WHERE id=?", [req.params.id]);
    res.json({ message: "Service deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
