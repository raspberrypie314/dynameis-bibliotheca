// Daftar kode referral yang valid
const REFERRALS = ["K144", "L1ST", "L4N1", "ZU12", "D412", "H311"];

// Cek apakah kode referral valid
function isValidReferral(code) {
  if (!code) return false;
  return REFERRALS.includes(code.toUpperCase());
}

// Normalisasi kode referral (uppercase)
function normalizeReferral(code) {
  return code ? code.trim().toUpperCase() : "";
}