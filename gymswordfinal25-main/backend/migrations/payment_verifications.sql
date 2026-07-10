CREATE TABLE IF NOT EXISTS payment_verifications (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payment_verifications_order ON payment_verifications(order_id);
CREATE INDEX IF NOT EXISTS idx_payment_verifications_payment ON payment_verifications(razorpay_payment_id);
