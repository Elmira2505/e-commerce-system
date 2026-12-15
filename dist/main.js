import { fetchProducts } from "./services/apiServices.js";
async function main() {
    try {
        const products = await fetchProducts();
        console.log(products);
    }
    catch (error) {
        console.error("Application error", error);
    }
}
;
main();
//# sourceMappingURL=main.js.map