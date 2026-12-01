const { pool } = require("./config/db");

async function verifySettingsModule() {
  try {
    console.log("=== VERIFYING SYSTEM SETTINGS & ADMIN SECURITY IN POSTGRESQL ===");

    // 1. Fetch system settings key-value pairs
    const settingsRes = await pool.query("SELECT key_name, key_value, updated_at FROM system_settings ORDER BY id ASC;");
    console.log("\n⚙️ 1. POSTGRESQL SYSTEM SETTINGS TABLE:");
    console.table(settingsRes.rows);

    // 2. Fetch admin user profile
    const adminRes = await pool.query("SELECT id, full_name, email, role, is_active FROM admin_users WHERE email = 'admin@superkart.com';");
    console.log("\n🔐 2. POSTGRESQL ADMIN SESSION PROFILE:");
    console.table(adminRes.rows);

    process.exit(0);

  } catch (err) {
    console.error("Verification Error:", err.message);
    process.exit(1);
  }
}

verifySettingsModule();
