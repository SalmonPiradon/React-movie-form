const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateForm({ name, email, movie }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!emailPattern.test(email)) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return errors;
}
