require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTable() {
    const { data, error } = await supabase.from('job_applications').select('*').limit(1);
    if (error) {
        console.error("Error accessing job_applications:", error.message);
    } else {
        console.log("Table job_applications exists. Data:", data);
    }
}
checkTable();
