import { createClient } from "@supabase/supabase-js";
import "dotenv/config";
import fs from 'fs';
import path from 'path';

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_KEY || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("Missing VITE_SUPABASE_URL or VITE_SUPABASE_KEY");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Read treatments from public/treatments.json
// Note: adjusting path to point to ../public/treatments.json from server dir
const treatmentsPath = path.join(process.cwd(), '../public/treatments.json');
const treatmentsRaw = fs.readFileSync(treatmentsPath, 'utf-8');
const treatments = JSON.parse(treatmentsRaw);

async function syncTreatments() {
    console.log("Syncing treatments...");
    console.log(`Found ${treatments.length} treatments in JSON.`);

    for (const treatment of treatments) {
        // Find the treatment by title (case-insensitive)
        // We filter by category 'treatment' just in case, though title should be unique enough
        const { data: existingService, error: fetchError } = await supabase
            .from('offerings')
            .select('id, title')
            .ilike('title', treatment.title)
            .eq('category', 'treatment')
            .maybeSingle();

        if (fetchError) {
            console.error(`Error fetching treatment '${treatment.title}':`, fetchError);
            continue;
        }

        if (existingService) {
            // Use 'dsc' as 'long_dsc' because 'long_dsc' is missing in JSON
            const longDesc = treatment.long_dsc || treatment.dsc;

            console.log(`Found treatment: ${existingService.title} (ID: ${existingService.id}). Updating long_dsc...`);
            const { error: updateError } = await supabase
                .from('offerings')
                .update({ long_dsc: longDesc })
                .eq('id', existingService.id);

            if (updateError) {
                console.error(`Error updating treatment '${treatment.title}':`, updateError);
            } else {
                console.log(`Updated '${treatment.title}' successfully.`);
            }
        } else {
            console.warn(`Treatment '${treatment.title}' not found in database.`);
        }
    }
    console.log("Sync complete.");
}

syncTreatments();
