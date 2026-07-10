CREATE TABLE IF NOT EXISTS referral_shares (
  id BIGSERIAL PRIMARY KEY,
  referrer_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  share_method VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_referral_shares_referrer ON referral_shares(referrer_id);
