const API_URL = "https://dummyjson.com/products";
export async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP Error:, ${response.status}`);
        }
        const data = await response.json();
        console.log("product received:", data.products.length);
        return data.products;
    }
    catch (error) {
        console.error("faled to fetch produts:", error);
        throw error;
    }
}
//# sourceMappingURL=apiServices.js.map