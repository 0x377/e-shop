export interface Category {
  id: string;
  name: string;
  active: boolean;
  created_at: Date;
  updated_at: Date | null;
}

export type CategoryCreate = Pick<Category, "name" | "active">;
export type CategoryUpdate = Pick<Category, "name" | "active">;

export interface CategoryFunction {
  createCategory(category: CategoryCreate): Promise<void>;
  uodateCategory(category: CategoryUpdate): Promise<void>;
  getAllCategories(name: string): Promise<Category | undefined>;
  getAllCategories(): Promise<Category[]>;
}
