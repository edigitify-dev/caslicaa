CREATE TABLE IF NOT EXISTS career_applications (
  id varchar(36) PRIMARY KEY,
  job_slug varchar(255) NOT NULL,
  job_title varchar(200) NOT NULL,
  name varchar(150) NOT NULL,
  email varchar(254) NOT NULL,
  phone varchar(40) NOT NULL,
  message text NOT NULL DEFAULT '',
  resume_filename varchar(150) NOT NULL,
  resume_content_type varchar(100) NOT NULL,
  resume_size integer NOT NULL CHECK (resume_size > 0 AND resume_size <= 5242880),
  hr_email_status varchar(20) NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS career_applications_created_at_idx ON career_applications (created_at DESC);
CREATE TABLE IF NOT EXISTS career_application_resumes (
  application_id varchar(36) PRIMARY KEY REFERENCES career_applications(id) ON DELETE CASCADE,
  content_base64 text NOT NULL
);
