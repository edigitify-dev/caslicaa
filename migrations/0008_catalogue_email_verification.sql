ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS email_code_hash varchar(64);
ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS email_verified_at timestamptz;
ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS email_sent_at timestamptz;
ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS email_attempts integer NOT NULL DEFAULT 0;
ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS email_send_count integer NOT NULL DEFAULT 0;
ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS email_send_pending boolean NOT NULL DEFAULT false;
