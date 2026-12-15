CREATE TABLE IF NOT EXISTS public.admission_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  received_at timestamptz NOT NULL DEFAULT now(),
  parent_name varchar(100) NOT NULL,
  email varchar(254) NOT NULL,
  phone varchar(16) NOT NULL,
  enquiry_type text NOT NULL,
  school_stage text NOT NULL,
  message varchar(1500) NOT NULL DEFAULT '',
  consent boolean NOT NULL CHECK (consent),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed'))
);
