const { pool } = require("./config/db");

async function verifyDashboardFeatures() {
  try {
    console.log("=== VERIFYING RECENT ORDERS, TOP CONTESTS & QUICK DISPATCH ===");

    // 1. Top 5 Recent Orders
    const recentOrdersRes = await pool.query(`
      SELECT o.id, o.order_total, o.payment_method, o.status, o.created_at, u.first_name, u.last_name
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT 5
    `);

    console.log("\n📦 1. TOP 5 RECENT CUSTOMER ORDERS IN POSTGRESQL:");
    console.table(recentOrdersRes.rows);

    // 2. Top 3 Popular Contests
    const topContestsRes = await pool.query(`
      SELECT c.id, c.title, c.entry_fee, c.joined_count, p.image_url
      FROM contests c
      LEFT JOIN products p ON c.product_id = p.id
      ORDER BY c.joined_count DESC, c.id ASC
      LIMIT 3
    `);

    console.log("\n🏆 2. TOP 3 POPULAR CONTEST DROPS IN POSTGRESQL:");
    console.table(topContestsRes.rows);

    process.exit(0);

  } catch (err) {
    console.error("Verification Error:", err.message);
    process.exit(1);
  }
}

verifyDashboardFeatures();
