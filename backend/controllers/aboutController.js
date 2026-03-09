const pool = require("../config/database");

// GET ABOUT
exports.getAbout = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM about");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE ABOUT (ADMIN)
exports.updateAbout = async (req, res) => {
  try {
    const { title, description1, description2, years_excellence } = req.body;
    await pool.query("UPDATE about SET title=?, description1=?, description2=?, years_excellence=? WHERE id=?", [title, description1, description2, years_excellence, req.params.id]);
    res.json({ message: "About updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ABOUT SKILLS
exports.getSkills = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM about_skills");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addSkill = async (req, res) => {
  try {
    const { skill_name } = req.body;
    const [result] = await pool.query("INSERT INTO about_skills (name) VALUES (?)", [skill_name]);
    res.json({ id: result.insertId, name: skill_name, message: "Skill added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE SKILL (ADMIN)
exports.deleteSkill = async (req, res) => {
  try {
    await pool.query("DELETE FROM about_skills WHERE id=?", [req.params.id]);
    res.json({ message: "Skill deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE SKILL (ADMIN)
exports.updateSkill = async (req, res) => {
  try {
    const { skill_name } = req.body;
    await pool.query("UPDATE about_skills SET name=? WHERE id=?", [skill_name, req.params.id]);
    res.json({ message: "Skill updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
