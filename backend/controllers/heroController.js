const pool = require("../config/database");

// GET HERO
exports.getHero = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM hero");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE HERO (ADMIN)
exports.updateHero = async (req, res) => {
  try {
    const { title, description, tagline, years_experience, projects_done, client_satisfaction } = req.body;
    console.log("UPDATE REQUEST RECEIVED:", {
      id: req.params.id,
      title,
      description,
      tagline,
      years_experience,
      projects_done,
      client_satisfaction,
    });

    const result = await pool.query("UPDATE hero SET title=?, description=?, tagline=?, years_experience=?, projects_done=?, client_satisfaction=? WHERE id=?", [
      title,
      description,
      tagline,
      years_experience,
      projects_done,
      client_satisfaction,
      req.params.id,
    ]);

    console.log("UPDATE RESULT:", result);

    // Verify data was actually updated
    const [updated] = await pool.query("SELECT * FROM hero WHERE id=?", [req.params.id]);
    console.log("DATA AFTER UPDATE:", updated[0]);

    res.json({ message: "Hero updated successfully", data: updated[0] });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};
