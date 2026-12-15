

export class Product {
   id!: number;
  title!: string;
  description!:  string;
  SKU!: string;
  discountPersantage!: number;
  price!: number;
  category!: number;
  brand!: number;
  trumbnail!: string;

  constructor ( data: IProduct){
      Object.assign(this, data);
  }
}
