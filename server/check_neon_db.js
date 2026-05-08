import pg from 'pg';
import fs from 'fs';
const { Client } = pg;

const connectionString = "postgresql://neondb_owner:npg_94XWUlPVKBZd@ep-noisy-mode-aeb8gf8j-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require";

async function checkTables() {
    const client = new Client({ connectionString });
    await client.connect();

    const res = await client.query(`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public'
  `);

    const output = {};
    for (const row of res.rows) {
        const tableInfo = { columns: [] };
        const cols = await client.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = $1
    `, [row.table_name]);
        tableInfo.columns = cols.rows.map(c => `${c.column_name} (${c.data_type})`);
        output[row.table_name] = tableInfo;
    }

    fs.writeFileSync('neon_schema.json', JSON.stringify(output, null, 2), 'utf-8');
    console.log("Wrote schema to neon_schema.json");

    await client.end();
}

checkTables().catch(console.error);
