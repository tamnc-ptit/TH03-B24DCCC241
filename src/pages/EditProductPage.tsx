import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/useProducts";

export default function EditProductPage() {
  const { id } = useParams();
  const { products, dispatch } = useProducts();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Chỉnh sửa sản phẩm</h2>
      <ProductForm
        initial={product}
        onSubmit={(updated) => {
          dispatch({ type: "UPDATE_PRODUCT", payload: updated });
          navigate("/");
        }}
      />
    </div>
  );
}
