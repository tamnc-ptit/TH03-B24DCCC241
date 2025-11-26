import { useReducer } from "react";
import { ProductContext } from "./ProductContext";
import { productReducer } from "../reducers/productReducer";
import { Product } from "../types/Product";

const initialProducts: Product[] = [
  { id: 1, ten: "iPhone 15 Pro", danhMuc: "Điện tử", gia: 25000000, soLuong: 10, moTa: "Flagship Apple" },
  { id: 2, ten: "Áo Thun Nam", danhMuc: "Quần áo", gia: 150000, soLuong: 50, moTa: "Cotton cao cấp" },
  { id: 3, ten: "Bánh mì", danhMuc: "Đồ ăn", gia: 10000, soLuong: 100, moTa: "Bánh mì Việt Nam" },
  { id: 4, ten: "Sách Dạy React", danhMuc: "Sách", gia: 250000, soLuong: 30, moTa: "Từ cơ bản đến nâng cao" },
];

export default function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  return (
    <ProductContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
}
