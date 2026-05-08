import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import pg from 'pg';

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY
);

const { Client } = pg;
const connectionString = "postgresql://neondb_owner:npg_94XWUlPVKBZd@ep-noisy-mode-aeb8gf8j-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require";

const tablesToMigrate = [
    'products',
    'trainers',
    'offerings',
    'bookings',
    'orders',
    'job_applications',
    'contact_messages',
    'subscribers',
    'subscriber_updates',
    'users',
    'addresses'
];

async function migrateData() {
    const neonClient = new Client({ connectionString });
    await neonClient.connect();

    for (const table of tablesToMigrate) {
        console.log(`\nMigrating table: ${table}...`);

        // Fetch from Supabase
        let { data, error } = await supabase.from(table).select('*');

        if (error) {
            console.warn(`Skipping ${table}: Error fetching from Supabase: ${error.message}`);
            continue;
        }

        if (!data || data.length === 0) {
            console.log(`Table ${table} is empty in Supabase.`);
            continue;
        }

        console.log(`Found ${data.length} rows in Supabase for table ${table}. Inserting into Neon DB...`);

        for (const row of data) {
            const keys = Object.keys(row);
            const values = Object.values(row);

            const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');
            const query = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders}) ON CONFLICT DO NOTHING`;

            try {
                await neonClient.query(query, values);
            } catch (err) {
                console.error(`Error inserting row into ${table}: ${err.message}`);
            }
        }

        console.log(`Finished migrating table: ${table}`);
    }

    await neonClient.end();
    console.log('\nMigration complete.');
}

migrateData().catch(console.error);
