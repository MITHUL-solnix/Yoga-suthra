import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config({ path: '../.env', override: true });

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

// Use Pool for better connection management in Express
export const pool = new Pool({
    connectionString,
});

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
});

export const query = (text, params) => pool.query(text, params);
