-- Add optional qualification columns to contact_inquiries
-- Run this in Supabase SQL Editor

ALTER TABLE public.contact_inquiries
  ADD COLUMN IF NOT EXISTS preferred_platform TEXT,
  ADD COLUMN IF NOT EXISTS budget TEXT,
  ADD COLUMN IF NOT EXISTS timeline TEXT;
