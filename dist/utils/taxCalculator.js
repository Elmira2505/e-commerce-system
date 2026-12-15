export function calculateTax(amount, tax) {
    return `$${((amount * tax) / 100).toFixed(2)}`;
}
console.log(calculateTax(100, 4.75));
//# sourceMappingURL=taxCalculator.js.map