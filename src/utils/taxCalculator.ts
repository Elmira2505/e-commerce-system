export function calculateTax(amount: number, tax: number): string {
  return `$${ ((amount * tax) / 100).toFixed(2) }`;
}


console.log(calculateTax(100, 4.75));