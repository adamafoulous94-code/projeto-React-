export function isValidBarcode(code: string) {
  return /^\d{8,14}$/.test(code);
}
