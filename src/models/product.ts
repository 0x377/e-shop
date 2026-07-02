export interface Product {
  id: string;
  created_at: Date;
}

export interface ProductFunction {
  createProduct(product: Product): void;
}
