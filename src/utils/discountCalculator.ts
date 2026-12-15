export function calculateDiscount(price: number, tax: number): string {
  return `$${((price * tax) / 100).toFixed(2)}`;
}

console.log(calculateDiscount(3.33, 4.75));