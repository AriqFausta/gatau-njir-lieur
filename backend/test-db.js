const mysql = require("mysql2/promise");
require("dotenv").config();

async function testDB() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    // Check hero table columns
    const [columns] = await pool.query("DESCRIBE hero");
    console.log("=== HERO TABLE COLUMNS ===");
    columns.forEach((col) => console.log(`${col.Field}: ${col.Type}`));

    // Get hero data
    const [rows] = await pool.query("SELECT * FROM hero");
    console.log("\n=== HERO DATA ===");
    console.log(JSON.stringify(rows, null, 2));

    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

testDB();
