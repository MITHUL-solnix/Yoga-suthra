import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new pg.Pool({
    connectionString: "postgresql://neondb_owner:npg_94XWUlPVKBZd@ep-noisy-mode-aeb8gf8j-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

async function check() {
    try {
        const apps = await pool.query('SELECT name, image_url, status FROM job_applications');
        console.log('--- APPLICATIONS ---');
        console.log(apps.rows);

        const trainers = await pool.query('SELECT name, img, price FROM trainers');
        console.log('--- TRAINERS ---');
        console.log(trainers.rows);

        await pool.end();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

check();
