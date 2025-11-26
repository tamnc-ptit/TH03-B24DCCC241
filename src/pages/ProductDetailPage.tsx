import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/useProducts";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products } = useProducts();
  const navigate = useNavigate();

  const product = products.find(p => p.id === Number(id));

  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">{product.ten}</h2>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
      <button
        onClick={() => navigate(-1)}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Quay lại
      </button>
    </div>
  );
}
