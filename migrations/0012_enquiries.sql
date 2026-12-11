CREATE TABLE IF NOT EXISTS enquiries (
  id varchar(36) PRIMARY KEY,
  name varchar(150) NOT NULL,
  email varchar(254) NOT NULL,
  company varchar(200) NOT NULL DEFAULT '',
  phone varchar(40) NOT NULL DEFAULT '',
  topic varchar(150) NOT NULL,
  product varchar(250) NOT NULL DEFAULT '',
  message text NOT NULL,
  source varchar(20) NOT NULL CHECK (source IN ('contact', 'floating', 'product')),
  page_path varchar(500) NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_status_idx ON enquiries (status);
CREATE TABLE IF NOT EXISTS enquiry_rate_limits (
  key varchar(64) PRIMARY KEY,
  count integer NOT NULL,
  resets_at timestamptz NOT NULL
);
