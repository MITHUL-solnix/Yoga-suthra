import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new pg.Pool({
    connectionString: "postgresql://neondb_owner:npg_94XWUlPVKBZd@ep-noisy-mode-aeb8gf8j-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

async function runMigration() {
    try {
        console.log('--- STARTING MIGRATION ---');
        
        // Ensure image_url exists in job_applications
        await pool.query("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS image_url TEXT");
        console.log('✅ Checked image_url in job_applications');

        // Ensure img exists in trainers (using correctly named column from AdminDashboard)
        await pool.query("ALTER TABLE trainers ADD COLUMN IF NOT EXISTS img TEXT");
        console.log('✅ Checked img in trainers');

        // Verify column names for job_applications
        const res = await pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'job_applications'");
        console.log('Current job_applications columns:', res.rows.map(r => r.column_name).join(', '));

        await pool.end();
        console.log('--- MIGRATION COMPLETE ---');
        process.exit(0);
    } catch (e) {
        console.error('❌ MIGRATION FAILED:', e.message);
        process.exit(1);
    }
}

runMigration();
