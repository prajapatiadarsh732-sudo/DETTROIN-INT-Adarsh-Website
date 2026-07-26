// Lightweight frontend-only validation helpers shared by the Admission
// Enquiry form and the Contact form. No backend, no persistence.

export function isRequired(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value) {
  // Accepts 10-digit Indian numbers, optionally with +91 / spaces / dashes
  const digits = value.replace(/[\s-]/g, "");
  return /^(\+91)?[6-9]\d{9}$/.test(digits);
}
