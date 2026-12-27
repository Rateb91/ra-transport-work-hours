import "dotenv/config";
import express from "express";
import pg from "pg";

const { Pool } = pg;
const app = express();
const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 3001);

const required = ["PGHOST", "PGPORT", "PGDATABASE", "PGUSER", "PGPASSWORD"];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(", ")}`);
  process.exit(1);
}

const pool = new Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  // Enforce read-only transactions for this first connectivity phase.
  options: "-c default_transaction_read_only=on",
  max: 3,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 10000,
});

app.disable("x-powered-by");
app.get("/api/health", async (_req, res) => {
  let client;
  try {
    client = await pool.connect();
    await client.query("BEGIN READ ONLY");
    const result = await client.query(
      "SELECT current_database() AS database, current_user AS db_user, current_setting('default_transaction_read_only') AS read_only"
    );
    await client.query("ROLLBACK");
    res.json({ ok: true, database: result.rows[0].database, db_user: result.rows[0].db_user, read_only: result.rows[0].read_only === "on" });
  } catch (error) {
    if (client) {
      try { await client.query("ROLLBACK"); } catch {}
    }
    console.error("Database health check failed:", error.message);
    res.status(503).json({ ok: false, error: "Local database connection failed" });
  } finally {
    client?.release();
  }
});

const server = app.listen(PORT, HOST, () => {
  console.log(`RA Transport local API listening at http://${HOST}:${PORT}`);
  console.log("Database access is forced to read-only in this phase.");
});

async function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
