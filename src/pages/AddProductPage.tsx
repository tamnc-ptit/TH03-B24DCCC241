import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../context/useProducts";

export default function AddProductPage() {
  const { dispatch, products } = useProducts();
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Thêm sản phẩm mới</h2>
      <ProductForm
        initial={{
          id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
          ten: "",
          danhMuc: "",
          gia: 0,
          soLuong: 0,
          moTa: "",
        }}
        onSubmit={(newProduct) => {
          dispatch({ type: "ADD_PRODUCT", payload: newProduct });
          navigate("/");
        }}
      />
    </div>
  );
}
