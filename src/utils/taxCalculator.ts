export function calculateTax(amount: number, tax: number): number {
  return  Number(((amount * tax) / 100).toFixed(2));
}


console.log(calculateTax(100, 4.75));