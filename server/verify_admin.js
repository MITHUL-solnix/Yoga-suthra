import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

// Force load the service key from the .env file in the current directory or parent
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const url = process.env.SUPABASE_URL;

console.log("Testing with URL:", url);
console.log("Testing with Key length:", serviceKey ? serviceKey.length : "MISSING");

const supabase = createClient(url, serviceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

async function testAdminInsert() {
    console.log("Attempting administrative insert...");
    const { data, error } = await supabase
        .from('products')
        .insert([{
            title: 'ADMIN_TEST_PRODUCT',
            price: 1,
            dsc: 'Test from backend script',
            category: 'oils'
        }])
        .select();

    if (error) {
        console.error("INSERT FAILED:", error.message);
    } else {
        console.log("INSERT SUCCESS! ID:", data[0].id);
        // clean up
        await supabase.from('products').delete().eq('id', data[0].id);
        console.log("Cleaned up test record.");
    }
}

testAdminInsert();
