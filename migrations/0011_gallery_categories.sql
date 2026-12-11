ALTER TABLE gallery_collections
  ADD COLUMN IF NOT EXISTS categories json NOT NULL DEFAULT '[]'::json;
