import { createContext } from "react";
import { Product } from "../types/Product";

export type ProductContextType = {
  products: Product[];
  dispatch: React.Dispatch<any>;
};

export const ProductContext = createContext<ProductContextType | undefined>(undefined);
