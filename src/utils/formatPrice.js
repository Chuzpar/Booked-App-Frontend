// turns a price number/string into a KSH-formatted string, e.g. "KSH 1,299"
export function formatPrice(price) {
  const num = Number(price);
  if (isNaN(num)) return "";
  return `KSH ${num.toLocaleString("en-KE")}`;
}