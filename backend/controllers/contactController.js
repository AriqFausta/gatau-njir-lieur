const pool = require("../config/database");

// GET CONTACT INFO
exports.getContactInfo = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM contact_info LIMIT 1");
    res.json(rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST CONTACT FORM
exports.sendContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        error: "Name, email, and message are required",
      });
    }

    await pool.query("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)", [name, email, message]);

    res.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET MESSAGES (ADMIN)
exports.getMessages = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM contacts ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE CONTACT INFO (ADMIN)
exports.updateContactInfo = async (req, res) => {
  try {
    const { address, email, phone } = req.body;
    await pool.query("UPDATE contact_info SET address=?, email=?, phone=? WHERE id=?", [address, email, phone, req.params.id || 1]);
    res.json({ message: "Contact info updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE MESSAGE
exports.deleteMessage = async (req, res) => {
  try {
    await pool.query("DELETE FROM contacts WHERE id=?", [req.params.id]);
    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
