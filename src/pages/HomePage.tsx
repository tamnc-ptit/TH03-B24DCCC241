import { useProducts } from "../context/useProducts";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const { products } = useProducts();

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
