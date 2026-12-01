const { pool } = require("./config/db");

async function verifyFunnelMatrix() {
  try {
    console.log("=== VERIFYING CONTEST CONVERSION FUNNEL MATRIX IN POSTGRESQL ===");

    // 1. Total Slot Bookings
    const totalSlotsRes = await pool.query("SELECT COUNT(*) FROM user_contest_entries;");
    console.log(`\n🎟️ 1. TOTAL SLOT BOOKINGS: ${totalSlotsRes.rows[0].count}`);

    // 2. Grand Prizes Dispatched
    const winnersRes = await pool.query("SELECT COUNT(*) FROM user_contest_entries WHERE is_winner = TRUE;");
    const winnersListRes = await pool.query("SELECT id, user_id, contest_id, is_winner, claim_type, claim_status, order_id FROM user_contest_entries WHERE is_winner = TRUE;");
    console.log(`\n🏆 2. GRAND PRIZES DISPATCHED: ${winnersRes.rows[0].count}`);
    console.table(winnersListRes.rows);

    // 3. Instant UPI Cashbacks Refunded
    const cashbackRes = await pool.query("SELECT COUNT(*) FROM user_contest_entries WHERE claim_type = 'CASHBACK';");
    console.log(`\n💵 3. UPI CASHBACKS REFUNDED: ${cashbackRes.rows[0].count}`);

    // 4. Product Purchases Converted
    const buyRemainingRes = await pool.query("SELECT COUNT(*) FROM user_contest_entries WHERE claim_type = 'BUY_REMAINING';");
    const buyRemainingListRes = await pool.query("SELECT id, user_id, contest_id, is_winner, claim_type, claim_status, order_id FROM user_contest_entries WHERE claim_type = 'BUY_REMAINING';");
    console.log(`\n🛍️ 4. PRODUCT PURCHASES CONVERTED: ${buyRemainingRes.rows[0].count}`);
    console.table(buyRemainingListRes.rows);

    process.exit(0);

  } catch (err) {
    console.error("Verification Error:", err.message);
    process.exit(1);
  }
}

verifyFunnelMatrix();
