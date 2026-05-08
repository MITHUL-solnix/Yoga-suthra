-- Create Offerings Table (for Services and Treatments)
create table if not exists offerings (
  id bigint primary key generated always as identity,
  title text not null,
  dsc text, -- Short description used in cards
  long_dsc text, -- Detailed description for the detail page
  price numeric,
  discount numeric default 0,
  category text not null, -- 'service' or 'treatment'
  img text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Disable RLS for simplicity (matching your other tables)
alter table offerings disable row level security;
