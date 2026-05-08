import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
});

async function checkSchema() {
    try {
        const res = await pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'job_applications'");
        console.log('Columns in job_applications:');
        console.log(res.rows.map(r => r.column_name));
        
        const apps = await pool.query("SELECT * FROM job_applications LIMIT 5");
        console.log('Recent applications:');
        console.log(JSON.stringify(apps.rows, null, 2));

        await pool.end();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

checkSchema();
