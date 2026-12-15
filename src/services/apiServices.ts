//const API_URL = "https://dummyjson.com/products";

import { handleError } from "../utils/errorHandler.js";

const API_URL = "https://dummyjson.com/products?limit=5";

export async function fetchProducts(): Promise<any[]> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const data = await response.json();
    //  console.log("product received:", data.products.length)
    return data.products;
  } catch (error: unknown) {
    console.error(handleError(error));
    throw error;
  }
}
