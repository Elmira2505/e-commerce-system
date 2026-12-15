export function calculateDiscount(price, tax) {
    return `$${((price * tax) / 100).toFixed(2)}`;
}
console.log(calculateDiscount(3.33, 4.75));
//# sourceMappingURL=discountCalculator.js.map