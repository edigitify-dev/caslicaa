ALTER TABLE catalogue_requests
  ADD COLUMN IF NOT EXISTS catalogue_label varchar(150) NOT NULL DEFAULT 'Standard catalogue',
  ADD COLUMN IF NOT EXISTS catalogue_specifications varchar(300) NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS whatsapp_consent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS customer_email_delivery_status varchar(20) NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS customer_email_delivered_at timestamptz,
  ADD COLUMN IF NOT EXISTS whatsapp_delivery_status varchar(20) NOT NULL DEFAULT 'not_consented',
  ADD COLUMN IF NOT EXISTS whatsapp_delivered_at timestamptz,
  ADD COLUMN IF NOT EXISTS sales_email_delivery_status varchar(20) NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS sales_email_delivered_at timestamptz;

UPDATE catalogue_requests AS requests
SET catalogue_label = files.label,
    catalogue_specifications = files.specifications
FROM catalogue_files AS files
WHERE requests.catalogue_id = files.id
  AND requests.catalogue_label = 'Standard catalogue'
  AND requests.catalogue_specifications = '';
