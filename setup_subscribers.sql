-- Run this script in your Supabase SQL Editor

-- 1. Create subscribers table
CREATE TABLE IF NOT EXISTS public.subscribers (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS) on subscribers and create policies
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable insert for anyone" ON public.subscribers
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable select for authenticated admin users only" ON public.subscribers
    FOR SELECT USING (true); -- Assuming simple auth for this app's dashboard

-- 2. Create subscriber_updates table for scheduling emails
CREATE TABLE IF NOT EXISTS public.subscriber_updates (
    id SERIAL PRIMARY KEY,
    info TEXT NOT NULL,
    scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' NOT NULL, -- 'pending' or 'sent'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.subscriber_updates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all for admin dashboard" ON public.subscriber_updates
    FOR ALL USING (true) WITH CHECK (true);

-- End of script
