const { Pool } = require('pg');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  '';

const pool = new Pool({
  connectionString,
  // Supabase requires SSL; the local test database (local-dev/) does not support it.
  ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false },
});

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || '';
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

if (!supabase) {
  console.error('⚠️  Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY / SUPABASE_SECRET_KEY in environment.');
}

// Test connection on startup
if (connectionString) {
  pool.query('SELECT NOW()')
    .then(() => console.log(`✅ Connected to PostgreSQL (${process.env.DATABASE_SSL === 'false' ? 'local' : 'Supabase'})`))
    .catch(err => console.error('❌ PostgreSQL connection error:', err.message));
} else {
  console.error('⚠️  Missing DATABASE_URL / POSTGRES_URL in environment.');
}

module.exports = { pool, supabase };
