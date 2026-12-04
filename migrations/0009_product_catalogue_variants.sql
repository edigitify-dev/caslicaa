ALTER TABLE catalogue_files DROP CONSTRAINT IF EXISTS catalogue_files_pkey;

ALTER TABLE catalogue_files
  ADD COLUMN IF NOT EXISTS id varchar(100),
  ADD COLUMN IF NOT EXISTS label varchar(150) NOT NULL DEFAULT 'Standard catalogue',
  ADD COLUMN IF NOT EXISTS specifications varchar(300) NOT NULL DEFAULT '';

UPDATE catalogue_files
SET id = product_id
WHERE id IS NULL;

ALTER TABLE catalogue_files ALTER COLUMN id SET NOT NULL;
ALTER TABLE catalogue_files ADD CONSTRAINT catalogue_files_pkey PRIMARY KEY (id);
ALTER TABLE catalogue_requests ADD COLUMN IF NOT EXISTS catalogue_id varchar(100);

UPDATE catalogue_requests AS requests
SET catalogue_id = files.id
FROM catalogue_files AS files
WHERE requests.catalogue_id IS NULL
  AND requests.product_id = files.product_id;

CREATE INDEX IF NOT EXISTS catalogue_files_product_id_idx
  ON catalogue_files (product_id, updated_at DESC);
