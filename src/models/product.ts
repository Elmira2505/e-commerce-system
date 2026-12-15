import { calculateDiscount } from "../utils/discountCalculator.js";


export class Product {
  id: number;
  title: string;
  sku: string;
  description: string;
  discountPercentage: number;
  price: number;
  category: string;
  brand: number;
  trumbnail: string;
  constructor(
    id: number,
    title: string,
    description: string,
    sku: string,
    discountPercentage: number,
    price: number,
    category: string,
    brand: number,
    trumbnail: string,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.sku = sku;
    this.discountPercentage = discountPercentage;
    this.price = price;
    this.category = category;
    this.brand = brand;
    this.trumbnail = trumbnail;
  }

  getPriceWithDiscount(): number {
    return this.price - calculateDiscount(this.price, this.discountPercentage);
  }

  displayDetails(): string {
    return `${this.sku} -  ${this.title} / ${this.description}`;
  }
}
