import { fetchProducts } from "./services/apiServices.js";
import { Product } from "./models/product.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { calculateDiscount } from "./utils/discountCalculator.js";
import { loadError, handleError } from "./utils/errorHandler.js";

async function main(): Promise<void> {
  try {
    const productsData = await fetchProducts();
    const products = productsData.map(
      (item: Product) =>
        new Product(
          item.id,
          item.title,
          item.description,
          item.sku,
          item.discountPercentage,
          item.price,
          item.category,
          item.brand,
          item.trumbnail,
        ),
    );
    console.log(products);

    products.forEach((product: Product, index: number) => {
      const tax = product.category == "groceries" ? 3 : 4.75;
      console.log(++index, product.displayDetails());
      console.log("Price: $", product.price);

      console.log("Discount Percentage: ", product.discountPercentage, "%");
      console.log(
        "Discount: $",
        calculateDiscount(product.price, product.discountPercentage),
      );
      console.log("Discounted Price: $", product.getPriceWithDiscount());
      console.log("Tax Percentage:", tax, "%");
      console.log("Tax: $", calculateTax(product.price, tax));
      console.log(
        "Final Price: ",
        product.getPriceWithDiscount() + calculateTax(product.price, tax),
      );
      console.log("*******************************");
    });
  } catch (error) {
    console.error("Application error", error);
  }
}

main();
