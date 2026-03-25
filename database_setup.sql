-- ============================================
-- Supabase SQL Editor me paste karke Run karo
-- Dashboard → SQL Editor → New Query
-- ============================================

CREATE TABLE IF NOT EXISTS portfolio_greetings (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  message TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Agar insert error aaye to ye bhi run karo (RLS disable):
-- ALTER TABLE portfolio_greetings DISABLE ROW LEVEL SECURITY;
