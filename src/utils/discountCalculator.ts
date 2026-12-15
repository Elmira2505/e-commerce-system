export function calculateDiscount(price: number, discountPercentage: number): number {
  return Number(((price * discountPercentage) / 100).toFixed(2));
}

//console.log(calculateDiscount(3.33, 4.75));
