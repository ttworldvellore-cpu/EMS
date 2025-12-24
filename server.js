const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 3001;

// =======================
// Middleware
// =======================
app.use(cors());
app.use(express.json());

// =======================
// MySQL Connection Pool
// (NO database specified – multi schema)
// =======================
const pool = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "SnOwDrOp@123456",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// =======================
// Test MySQL Connection
// =======================
pool.getConnection((err, conn) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
    return;
  }
  console.log("✅ Successfully connected to MySQL");
  conn.release();
});

// =======================
// Allowed Schemas (Databases)
// =======================
const ALLOWED_SCHEMAS = [
  "ttworld",
  "talenttechmanufacturing",
  "tt_event",
  "thamizhan_matrimony",
  "tt_recruiters",
  "bookings",
  "e_savai",
  "print_copies"
];

function validateSchema(schema) {
  return ALLOWED_SCHEMAS.includes(schema);
}

// =======================
// Helper: Map DB Row → Frontend Format
// =======================
function mapRow(row, schema) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    status: row.status,
    category: schema,          // 🔑 frontend expects `category`
    createdAt: row.created_at  // 🔑 frontend expects `createdAt`
  };
}

// =======================
// Health Check
// =======================
app.get("/api/health", (req, res) => {
  pool.query("SELECT 1", err => {
    if (err) {
      return res.status(500).json({ status: "DB_DOWN" });
    }
    res.json({ status: "OK", db: "CONNECTED" });
  });
});

// =======================
// GET enquiries (single schema)
// =======================
app.get("/api/enquiries", (req, res) => {
  const schema = req.query.schema;

  if (!schema || !validateSchema(schema)) {
    return res.status(400).json({ error: "Invalid schema" });
  }

  const sql = `SELECT * FROM ${schema}.enquiries ORDER BY created_at DESC`;

  pool.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(results.map(r => mapRow(r, schema)));
  });
});

// =======================
// GET enquiries (ALL schemas)
// =======================
app.get("/api/enquiries/all", async (req, res) => {
  try {
    let allEnquiries = [];

    for (const schema of ALLOWED_SCHEMAS) {
      const sql = `SELECT * FROM ${schema}.enquiries`;

      const rows = await new Promise(resolve => {
        pool.query(sql, (err, results) => {
          if (err) return resolve([]);
          resolve(results.map(r => mapRow(r, schema)));
        });
      });

      allEnquiries.push(...rows);
    }

    allEnquiries.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    res.json(allEnquiries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// =======================
// CREATE enquiry
// =======================
app.post("/api/enquiries", (req, res) => {
  const { category, name, email, phone, subject, message, status } = req.body;

  if (!category || !validateSchema(category)) {
    return res.status(400).json({ error: "Invalid schema" });
  }

  const sql = `
    INSERT INTO ${category}.enquiries
    (name, email, phone, subject, message, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  pool.query(
    sql,
    [name, email, phone, subject, message, status || "new"],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Database error" });
      }

      res.json({
        id: result.insertId,
        name,
        email,
        phone,
        subject,
        message,
        status: status || "new",
        category,
        createdAt: new Date().toISOString()
      });
    }
  );
});

// =======================
// UPDATE enquiry status
// =======================
app.patch("/api/enquiries/:id", (req, res) => {
  const { id } = req.params;
  const { category, status } = req.body;

  if (!category || !validateSchema(category)) {
    return res.status(400).json({ error: "Invalid schema" });
  }

  const sql = `UPDATE ${category}.enquiries SET status=? WHERE id=?`;

  pool.query(sql, [status, id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    res.json({ success: true });
  });
});

// =======================
// DELETE enquiry
// =======================
app.delete("/api/enquiries/:id", (req, res) => {
  const { id } = req.params;
  const category = req.query.category;

  if (!category || !validateSchema(category)) {
    return res.status(400).json({ error: "Invalid schema" });
  }

  const sql = `DELETE FROM ${category}.enquiries WHERE id=?`;

  pool.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Not found" });
    }

    res.json({ success: true });
  });
});

// =======================
// Start Server
// =======================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});
