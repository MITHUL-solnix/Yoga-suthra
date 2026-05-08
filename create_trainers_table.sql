-- Create Trainers Table
create table if not exists trainers (
  id bigint primary key generated always as identity,
  name text not null,
  role text,
  price numeric,
  phone text,
  email text,
  description text,
  img text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Disable RLS for simplicity as requested
alter table trainers disable row level security;
