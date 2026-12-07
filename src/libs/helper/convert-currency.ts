export function formatCurrency(input: string) {
  if (!input) return 'IDR 0';
  const parts = input.trim().split(/\s+/);
  const currency = parts[0] || 'IDR';
  const rawNumber = parts.slice(1).join('');
  const number = Number(rawNumber);
  if (!Number.isFinite(number)) {
    return `${currency} 0`;
  }
  const formattedNumber = number.toLocaleString('en-US');
  return `${currency} ${formattedNumber}`;
}
