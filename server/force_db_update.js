import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new pg.Pool({
    connectionString: "postgresql://neondb_owner:npg_94XWUlPVKBZd@ep-noisy-mode-aeb8gf8j-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

async function runForceMigration() {
    try {
        console.log('🚀 Starting Forced Database Update...');

        // 1. Fix Job Applications Table
        await pool.query("ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS image_url TEXT");
        console.log('✅ Column [image_url] added to job_applications');

        // 2. Fix Trainers Table
        await pool.query("ALTER TABLE trainers ADD COLUMN IF NOT EXISTS img TEXT");
        console.log('✅ Column [img] added to trainers');

        // 3. Fix Users Table (as per your SQL snippet)
        await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS phone_number TEXT");
        await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS address TEXT");
        await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS zip TEXT");
        await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS full_name TEXT");
        console.log('✅ User profile columns verified');

        // 4. Verify Job Applications Schema
        const res = await pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'job_applications'");
        const columns = res.rows.map(r => r.column_name);
        console.log('📦 Job Applications now has columns:', columns.join(', '));

        await pool.end();
        console.log('🎊 Database is now fully synchronized with the latest features!');
        process.exit(0);
    } catch (e) {
        console.error('❌ Database update failed:', e.message);
        process.exit(1);
    }
}

runForceMigration();
