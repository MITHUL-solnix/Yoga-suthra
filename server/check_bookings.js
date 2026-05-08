import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_KEY");
}

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY);

async function checkBookingTable() {
    console.log("Checking 'bookings' table...");
    try {
        const { data, error } = await supabase
            .from("bookings")
            .select("*")
            .limit(1);

        if (error) {
            console.error("Error accessing 'bookings' table:", error);
        } else {
            console.log("'bookings' table exists. Rows found:", data.length);
        }
    } catch (err) {
        console.error("Unexpected error:", err);
    }
}

checkBookingTable();
