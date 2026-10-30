CREATE TABLE IF NOT EXISTS product_catalogs (
  id varchar(100) PRIMARY KEY,
  items json NOT NULL,
  revision integer NOT NULL DEFAULT 0,
  updated_at timestamp NOT NULL DEFAULT now()
);
