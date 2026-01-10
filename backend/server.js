const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config(); // Added to support .env files if you use them locally

const app = express();

app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION CONFIGURATION ---
// This setup is "Hybrid": It uses the Neon string if available, 
// otherwise it uses your local settings.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_4HQmPjWbN1Xl@ep-orange-rain-a1flrisg-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require',
  ssl: {
    rejectUnauthorized: false, // Required for Neon and most cloud providers
  },
});

// Database check for both 'tours' and 'subscriptions' tables
const checkTables = async () => {
  try {
    const tables = ['tours', 'subscriptions'];
    for (const table of tables) {
      const res = await pool.query(`SELECT to_regclass('public.${table}')`);
      if (res.rows[0].to_regclass === null) {
        console.log(`⚠️  WARNING: Table "${table}" does not exist in the current database!`);
      } else {
        console.log(`✅ Table "${table}" is ready.`);
      }
    }
  } catch (err) {
    console.error('❌ Database Connection Error:', err.message);
  }
};
checkTables();

// --- TOURS ENDPOINTS ---

// GET: Fetch all tours
app.get('/tours', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tours ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error("SQL Error (GET /tours):", err.message);
    res.status(500).json({ error: "Failed to retrieve tours." });
  }
});

// POST: Add a new tour
app.post('/tours', async (req, res) => {
  const { name, category, description, slots, image } = req.body;
  if (!name || !category || !slots) {
    return res.status(400).json({ error: "Validation failed: Name, category, and slots are required." });
  }
  try {
    const query = `INSERT INTO tours (name, category, description, slots, image) VALUES ($1, $2, $3, $4, $5) RETURNING *`;
    const result = await pool.query(query, [name, category, description || '', slots, image || '']);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("SQL Error (POST /tours):", err.message);
    res.status(500).json({ error: "Database error occurred." });
  }
});

// --- SUBSCRIPTION ENDPOINTS ---

// GET: Fetch all subscriptions
app.get('/subscriptions', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM subscriptions');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to retrieve subscriptions." });
  }
});

// POST: Add a new subscription
app.post('/subscriptions', async (req, res) => {
  const { customer_name, email, tour_id } = req.body;

  if (!customer_name || !email || !tour_id) {
    return res.status(400).json({ error: "Name, Email, and Tour ID are required to subscribe." });
  }

  try {
    const query = `INSERT INTO subscriptions (customer_name, email, tour_id) VALUES ($1, $2, $3) RETURNING *`;
    const result = await pool.query(query, [customer_name, email, tour_id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("SQL Error (POST /subscriptions):", err.message);
    res.status(500).json({ error: "Could not process subscription." });
  }
});

// Use port from environment (Vercel) or 5001 (Local)
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 EcoVenture Backend running on port ${PORT}`);
});