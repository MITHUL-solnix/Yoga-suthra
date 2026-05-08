import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_KEY || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("Missing VITE_SUPABASE_URL or VITE_SUPABASE_KEY");
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const services = [
    {
        "title": "hata yoga",
        "long_dsc": "Hatha yoga is a branch of yoga that starts with physical practice, or asana, to align and calm the body and mind. It helps in preparing the body for deeper spiritual practices like meditation."
    },
    {
        "title": "yin yoga",
        "long_dsc": "Managing a yoga festival involves a combination of logistical, organizational, and promotional tasks. Whether you're planning a small local yoga festival or a larger-scale event, here's a step-by-step guide to help you with yoga festival management:"
    },
    {
        "title": "Yoga restorative ",
        "long_dsc": "Planning a yoga retreat requires attention to detail, excellent organization, and a deep understanding of the needs and desires of your target audience. With careful planning and execution, you can create a transformative and memorable experience for your retreat participants."
    },
    {
        "title": "Yoga kundalini",
        "long_dsc": "This title emphasizes the idea of achieving holistic health and radiance through the practice of yoga, which aligns with the wellness aspects of yoga. Feel free to adapt it to suit the specific focus and goals of your program."
    },
    {
        "title": "yoga postioning",
        "long_dsc": "TSome people hate going to workshops. Done wrong, they can be a huge waste of time and money. However, if they're planned well, they can be incredibly valuable for everyone involved. Workshops are great for brainstorming, interactive learning, building relationships, and problem-solving. This is why advance planning is critical."
    },
    {
        "title": "power yoga",
        "long_dsc": "Being a yoga teacher requires a lot of self promotion and preparation for classes. Whether you get yourself a regular gig at a yoga studio or go completely free lance you’ll have to self promote your classes, style, skills, and experience. And then once you get in the studio, you’ll have to deliver. Here are my top tech teacher tools to help you be"
    },
    {
        "title": "Vinyasa Flow",
        "long_dsc": "Vinyasa Flow is a dynamic and fluid style of yoga that synchronizes breath with movement. It involves a series of poses that flow seamlessly from one to the next, creating a continuous and rhythmic practice. Vinyasa Flow is known for its emphasis on creativity, allowing practitioners to explore different sequences and variations while maintaining a focus on breath awareness."
    },
    {
        "title": "yoga prenatal",
        "long_dsc": "Prenatal yoga is a gentle form of yoga adapted for pregnancy that combines stretching, mental centering, and focused breathing to support both physical comfort and emotional wellbeing during pregnancy."
    },
    {
        "title": "Yoga Therapy",
        "long_dsc": "Yoga therapy is a personalized approach to healing that integrates mind, body, and spirit. It utilizes poses, breathing techniques, and meditation to alleviate symptoms of various ailments, improve physical function, and enhance overall well-being. It is particularly effective for chronic pain, stress management, and injury rehabilitation."
    }
];

async function syncServices() {
    console.log("Syncing services...");
    for (const service of services) {
        // Find the service by title (case-insensitive)
        const { data: existingService, error: fetchError } = await supabase
            .from('offerings')
            .select('id, title')
            .ilike('title', service.title)
            .maybeSingle();

        if (fetchError) {
            console.error(`Error fetching service '${service.title}':`, fetchError);
            continue;
        }

        if (existingService) {
            console.log(`Found service: ${existingService.title} (ID: ${existingService.id}). Updating long_dsc...`);
            const { error: updateError } = await supabase
                .from('offerings')
                .update({ long_dsc: service.long_dsc })
                .eq('id', existingService.id);

            if (updateError) {
                console.error(`Error updating service '${service.title}':`, updateError);
            } else {
                console.log(`Updated '${service.title}' successfully.`);
            }
        } else {
            console.warn(`Service '${service.title}' not found in database.`);
        }
    }
    console.log("Sync complete.");
}

syncServices();
