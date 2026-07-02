export interface Category {
  id: string;
  created_at: Date;
}

export interface CategoryFunction {
  createCategory(category: Category): void;
}
