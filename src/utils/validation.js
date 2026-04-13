export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

export function isValidFrenchPhone(value) {
  let digits = String(value).replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("33")) {
    digits = "0" + digits.slice(2);
  }
  return digits.length === 10 && /^0[1-9]\d{8}$/.test(digits);
}
