const { pool } = require("./config/db");

async function fixBannersTable() {
  try {
    console.log("=== FIXING BANNERS TABLE IN POSTGRESQL ===");

    // Re-create banners table cleanly
    await pool.query("DROP TABLE IF EXISTS banners CASCADE;");
    await pool.query(`
      CREATE TABLE banners (
        id SERIAL PRIMARY KEY,
        campaign_title VARCHAR(255) DEFAULT 'SuperKart Campaign',
        image_url TEXT NOT NULL,
        category VARCHAR(50) DEFAULT 'all',
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Insert default banner slides
    await pool.query(`
      INSERT INTO banners (campaign_title, image_url, category, is_active)
      VALUES
      ('PREMIUM SMARTPHONES & SNEAKERS DROP', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9', 'all', TRUE),
      ('NIKE AIR JORDAN CHICAGO EDITION', 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a', 'shoes', TRUE);
    `);

    console.log("✅ Re-created and seeded 'banners' table in PostgreSQL!");

    const res = await pool.query("SELECT * FROM banners;");
    console.table(res.rows);

    process.exit(0);

  } catch (err) {
    console.error("Migration Error:", err.message);
    process.exit(1);
  }
}

fixBannersTable();
