CREATE TABLE IF NOT EXISTS catalogue_files (
  product_id varchar(100) PRIMARY KEY,
  object_key text NOT NULL,
  filename varchar(150) NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS catalogue_requests (
  token_hash varchar(64) PRIMARY KEY,
  product_id varchar(100) NOT NULL,
  product_title text NOT NULL,
  name varchar(150) NOT NULL,
  company varchar(200) NOT NULL,
  email varchar(254) NOT NULL,
  phone varchar(16) NOT NULL,
  verification_sid varchar(34),
  attempts integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  verified_at timestamptz,
  downloaded_at timestamptz,
  consent_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS catalogue_requests_created_at_idx ON catalogue_requests (created_at DESC);
CREATE TABLE IF NOT EXISTS catalogue_rate_limits (
  key varchar(100) PRIMARY KEY,
  count integer NOT NULL,
  resets_at timestamptz NOT NULL
);
