interface IProduct {
    id: number;
    title: string;
    description: string;
    SKU: string;
    discountPersantage: number;
    price: number;
    category: string;
    stock: number;
    brand: number;
    trumbnail: string;
}
export declare class Product implements IProduct {
    constructor(data: IProduct);
}
export {};
//# sourceMappingURL=product.d.ts.map