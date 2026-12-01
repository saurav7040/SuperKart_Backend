const { pool } = require("./config/db");

async function verifyDashboardKpiCounts() {
  try {
    console.log("=== VERIFYING EXACT POSTGRESQL DATABASE COUNTS FOR DASHBOARD CARDS ===");

    // 1. Count Orders
    const ordersRes = await pool.query("SELECT COUNT(*) FROM orders;");
    const ordersListRes = await pool.query("SELECT id, payment_method, status, order_total FROM orders ORDER BY created_at DESC;");

    console.log(`\n📦 1. ORDERS PLACED COUNT: ${ordersRes.rows[0].count}`);
    console.table(ordersListRes.rows);

    // 2. Count Live Active Contests
    const liveContestsRes = await pool.query("SELECT COUNT(*) FROM contests WHERE status = 'LIVE_REGISTRATION' AND entry_start_time <= NOW() AND entry_end_time >= NOW();");
    const allContestsRes = await pool.query("SELECT id, title, status, entry_start_time, entry_end_time FROM contests;");

    console.log(`\n⚡ 2. LIVE CONTEST DROPS COUNT: ${liveContestsRes.rows[0].count}`);
    console.table(allContestsRes.rows);

    // 3. Count Registered Users
    const usersRes = await pool.query("SELECT COUNT(*) FROM users;");
    const usersListRes = await pool.query("SELECT id, first_name, email, phone, created_at FROM users ORDER BY id ASC;");

    console.log(`\n👥 3. REGISTERED USERS COUNT: ${usersRes.rows[0].count}`);
    console.table(usersListRes.rows);

    process.exit(0);

  } catch (err) {
    console.error("Verification Error:", err.message);
    process.exit(1);
  }
}

verifyDashboardKpiCounts();
