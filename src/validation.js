// Same rules as the backend (src/utilitis/identity.js) and the main OPELSS app.
// The backend re-checks everything; these give visitors instant feedback.

export const CELLPHONE_OPTIONAL_CATEGORIES = ["UNISA Student", "Learner"];

const SA_MOBILE_RE = /^(?:0|\+27)[6-8]\d{8}$/;

export function normalizeCellphone(value) {
  return String(value ?? "").replace(/[\s\-()]/g, "");
}

function luhnOk(digits) {
  let total = 0;
  [...digits].reverse().forEach((ch, i) => {
    let n = Number(ch);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    total += n;
  });
  return total % 10 === 0;
}

function birthDateOk(yymmdd) {
  const yy = Number(yymmdd.slice(0, 2));
  const mm = Number(yymmdd.slice(2, 4));
  const dd = Number(yymmdd.slice(4, 6));
  const now = new Date();
  for (const century of [2000, 1900]) {
    const year = century + yy;
    const dt = new Date(year, mm - 1, dd);
    const real = dt.getFullYear() === year && dt.getMonth() === mm - 1 && dt.getDate() === dd;
    if (real && dt <= now) return true;
  }
  return false;
}

/** react-hook-form `validate` for the SA ID number: true or an error message. */
export function validateSaId(value) {
  const id = String(value ?? "").trim();
  if (!/^\d{13}$/.test(id)) return "ID number must be exactly 13 digits.";
  if (!birthDateOk(id.slice(0, 6))) return "ID number does not contain a valid birth date (YYMMDD).";
  if (!"01".includes(id[10])) return "ID number citizenship digit (11th digit) must be 0 or 1.";
  if (!luhnOk(id)) return "ID number check digit is incorrect.";
  return true;
}

/** react-hook-form `validate` for the cellphone, given the selected category. */
export function validateCellphone(value, category) {
  const cell = normalizeCellphone(value);
  if (!cell) {
    return CELLPHONE_OPTIONAL_CATEGORIES.includes(category) ? true : "Cellphone number is required.";
  }
  return SA_MOBILE_RE.test(cell) || "Enter a valid SA cellphone number, e.g. 0821234567 or +27821234567.";
}
