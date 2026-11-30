-- Ensure banners table supports flavor_label and product_cutout columns
ALTER TABLE IF EXISTS public.banners
  ADD COLUMN IF NOT EXISTS flavor_label TEXT,
  ADD COLUMN IF NOT EXISTS product_cutout TEXT;
