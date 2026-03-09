const mysql = require("mysql2/promise");
require("dotenv").config();

async function checkSchema() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const tables = ["about", "services", "portfolio", "contacts", "contact_info"];
  for (const table of tables) {
    try {
      const [columns] = await pool.query(`DESCRIBE ${table}`);
      console.log(`\n=== ${table} ===`);
      columns.forEach((col) => console.log(`${col.Field}`));
    } catch (err) {
      console.log(`ERROR ${table}: ${err.message}`);
    }
  }
  process.exit(0);
}

checkSchema();
