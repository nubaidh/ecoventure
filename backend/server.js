const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'ecoventure', 
  password: '', 
  port: 5432,
});

// Database check for both 'tours' and 'subscriptions' tables
const checkTables = async () => {
  try {
    const tables = ['tours', 'subscriptions'];
    for (const table of tables) {
      const res = await pool.query(`SELECT to_regclass('public.${table}')`);
      if (res.rows[0].to_regclass === null) {
        console.log(`⚠️  WARNING: Table "${table}" does not exist!`);
      } else {
        console.log(`✅ Table "${table}" is ready.`);
      }
    }
  } catch (err) {
    console.error('❌ Database Initialization Error:', err.message);
  }
};
checkTables();

// --- TOURS ENDPOINTS ---

// GET: Fetch all tours [Task 3.1]
app.get('/tours', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tours ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to retrieve tours." });
  }
});

// POST: Add a new tour with Validation [Task 3.1]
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
    res.status(500).json({ error: "Database error occurred." });
  }
});

// --- SUBSCRIPTION ENDPOINTS [Task 3 Requirement] ---

// GET: Fetch all subscriptions
app.get('/subscriptions', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM subscriptions');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to retrieve subscriptions." });
  }
});

// POST: Add a new subscription with Validation
app.post('/subscriptions', async (req, res) => {
  const { customer_name, email, tour_id } = req.body;

  // Validation: Check for required fields
  if (!customer_name || !email || !tour_id) {
    return res.status(400).json({ error: "Name, Email, and Tour ID are required to subscribe." });
  }

  try {
    const query = `INSERT INTO subscriptions (customer_name, email, tour_id) VALUES ($1, $2, $3) RETURNING *`;
    const result = await pool.query(query, [customer_name, email, tour_id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Could not process subscription." });
  }
});

app.listen(5001, () => {
  console.log('🚀 EcoVenture Backend running on http://localhost:5001');
});