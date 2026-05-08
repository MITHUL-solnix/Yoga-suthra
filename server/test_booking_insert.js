import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_KEY");
}

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY);

async function testBookingInsert() {
    console.log("Attempting to insert a test booking...");
    const testBooking = {
        user_name: "Test User",
        user_email: "test@example.com",
        user_phone: "1234567890",
        service_id: "test-service-id",
        service_title: "Test Service",
        service_type: "service",
        date_key: "2026-01-01",
        start_date: "2026-01-01",
        end_date: "2026-01-01",
        time: "10:00",
        duration: "Daily",
        price: 100 // Numeric
    };

    try {
        const { data, error } = await supabase
            .from("bookings")
            .insert([testBooking])
            .select();

        if (error) {
            console.error("❌ Insert failed:", error);
        } else {
            console.log("✅ Insert successful! Data:", data);
        }
    } catch (err) {
        console.error("❌ Unexpected error:", err);
    }
}

testBookingInsert();
