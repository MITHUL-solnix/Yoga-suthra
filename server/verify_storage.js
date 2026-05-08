import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const url = process.env.SUPABASE_URL;

const supabase = createClient(url, serviceKey);

async function checkStorage() {
    console.log("Checking Storage Buckets...");
    const { data: buckets, error } = await supabase.storage.listBuckets();

    if (error) {
        console.error("Error listing buckets:", error.message);
        return;
    }

    console.log("Buckets found:", buckets.map(b => `${b.name} (public: ${b.public})`));

    const imagesBucket = buckets.find(b => b.name === 'Images' || b.name === 'images');
    if (!imagesBucket) {
        console.error("CRITICAL: 'Images' bucket NOT found!");
    } else {
        console.log(`Found bucket: '${imagesBucket.name}'. Public? ${imagesBucket.public}`);
        if (!imagesBucket.public) {
            console.warn("WARNING: Bucket is NOT public. Images will not load.");
        }
    }
}

checkStorage();
