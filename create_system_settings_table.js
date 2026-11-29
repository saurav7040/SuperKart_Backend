const { pool } = require("./config/db");

async function createSystemSettingsTable() {
  try {
    console.log("=== CREATING SYSTEM SETTINGS TABLE IN POSTGRESQL ===");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS system_settings (
        id SERIAL PRIMARY KEY,
        key_name VARCHAR(100) UNIQUE NOT NULL,
        key_value TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Insert default settings if not exists
    await pool.query(`
      INSERT INTO system_settings (key_name, key_value)
      VALUES
      ('REFERRAL_CASHBACK_REWARD', '200'),
      ('SUPPORT_WHATSAPP_NUMBER', '+918767249855'),
      ('SUPPORT_EMAIL', 'support@superkart.com'),
      ('DEFAULT_DELIVERY_SLA', '7-8 business days'),
      ('DEFAULT_COURIER_PARTNER', 'Delhivery')
      ON CONFLICT (key_name) DO NOTHING;
    `);

    console.log("✅ Created 'system_settings' table in PostgreSQL!");

    const res = await pool.query("SELECT * FROM system_settings;");
    console.table(res.rows);

    process.exit(0);

  } catch (err) {
    console.error("Migration Error:", err.message);
    process.exit(1);
  }
}

createSystemSettingsTable();
