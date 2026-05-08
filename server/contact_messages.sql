-- Create Contact Messages Table
create table if not exists contact_messages (
  id bigint primary key generated always as identity,
  name text not null,
  email text not null,
  phone text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Disable RLS for simplicity (matching your other tables)
alter table contact_messages disable row level security;
