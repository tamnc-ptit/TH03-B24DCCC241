import ProductCard from "./ProductCard";
import { Product } from "../types/Product";

export default function ProductItem({ product }: { product: Product }) {
  return <ProductCard product={product} />;
}
