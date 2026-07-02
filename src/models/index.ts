import { UserFunction } from "./user";
import { CategoryFunction } from "./category";
import { ProductFunction } from "./product";
import { VisitFunction } from "./visit";

export interface Models
  extends UserFunction, CategoryFunction, ProductFunction, VisitFunction {}
