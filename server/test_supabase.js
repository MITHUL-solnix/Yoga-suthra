
import { supabase } from './db.js';

async function testConnection() {
    console.log("--- TEST START ---");

    // Check Table
    const { data: tableData, error: tableError } = await supabase.from('products').select('*').limit(1);
    if (tableError) {
        console.log("TABLE_CHECK: FAILED - " + tableError.message);
    } else {
        console.log("TABLE_CHECK: SUCCESS - Found " + (tableData ? tableData.length : 0) + " rows");
    }

    // Check Buckets
    const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
    if (bucketError) {
        console.log("BUCKET_CHECK: FAILED - " + bucketError.message);
    } else {
        console.log("BUCKET_CHECK: SUCCESS - Found " + (buckets ? buckets.length : 0) + " buckets");
        if (buckets) console.log("BUCKET_NAMES:", JSON.stringify(buckets.map(b => b.name)));
    }

    console.log("--- TEST END ---");
}

testConnection();
