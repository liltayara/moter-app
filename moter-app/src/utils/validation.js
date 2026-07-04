// ── Validation موحّد للفورمات ────────────────────────────────────────────
// كل دالة تُرجع سلسلة رسالة خطأ بالعربي أو null إذا كانت القيمة صحيحة.
// الاستخدام: const error = validateEmail(email); if (error) { ... }

export function validateEmail(value) {
  if (!value || !value.trim()) return "البريد الإلكتروني مطلوب";
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(value.trim())) return "صيغة البريد الإلكتروني غير صحيحة";
  return null;
}

export function validatePassword(value) {
  if (!value) return "كلمة المرور مطلوبة";
  if (value.length < 6) return "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
  return null;
}

export function validateRequired(value, fieldLabel = "هذا الحقل") {
  if (!value || !String(value).trim()) return `${fieldLabel} مطلوب`;
  return null;
}

export function validatePhone(value) {
  if (!value || !value.trim()) return "رقم الهاتف مطلوب";
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10) return "رقم الهاتف غير صحيح";
  return null;
}

export function validateMinLength(value, min, fieldLabel = "هذا الحقل") {
  if (!value || value.trim().length < min) return `${fieldLabel} يجب ألا يقل عن ${min} أحرف`;
  return null;
}

/**
 * يشغّل عدة validators على كائن فورم دفعة واحدة.
 * rules: { fieldName: (value, form) => errorString | null }
 * يُرجع { errors, isValid }
 */
export function validateForm(form, rules) {
  const errors = {};
  Object.entries(rules).forEach(([field, rule]) => {
    const err = rule(form[field], form);
    if (err) errors[field] = err;
  });
  return { errors, isValid: Object.keys(errors).length === 0 };
}
