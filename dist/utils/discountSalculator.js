export function calculateDiscount(price, tax) {
    return `$${((price * tax) / 100).toFixed(2)}`;
}
console.log(calculateDiscount(100, 4.75));
//# sourceMappingURL=discountSalculator.js.map