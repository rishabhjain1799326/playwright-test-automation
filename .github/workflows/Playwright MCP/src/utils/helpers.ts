export function formatPhone(n: string) {
  return n.replace(/[^0-9]/g, '').slice(0, 15);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
