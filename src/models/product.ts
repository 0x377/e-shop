export interface Product {
  id: string;
  user_id: string;
  category_id: string;
  name: string;
  description: string;
  price: string;
  stock: number;
  active: boolean;
  created_at: Date;
  updated_at: Date | null;
}

export type ProductCreate = Pick<
  Product,
  | "user_id"
  | "category_id"
  | "name"
  | "description"
  | "price"
  | "stock"
  | "active"
>;

export type ProductUpdate = Pick<
  Product,
  "name" | "description" | "price" | "stock" | "active"
>;

export type UpdatedBy = Pick<Product, "id" | "user_id" | "category_id">;

export interface ProductFunction {
  createProduct(product: ProductCreate): Promise<void>;
  updateProduct(upby: UpdatedBy, product: ProductUpdate): Promise<void>;
  getAllProductsByUserId(userId: string): Promise<Product[]>;
  getAllProductsByCategoryId(categoryId: string): Promise<Product[]>;
  getAllProducts(): Promise<Product[]>;
}
