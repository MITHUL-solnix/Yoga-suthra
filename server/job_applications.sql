-- Create job_applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  age integer NOT NULL,
  gender text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Note: Depending on your RLS settings, you might need to enable RLS and add policies.
-- If you use service_role key in the backend, it bypasses RLS.
