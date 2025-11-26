import { Link, useNavigate } from "react-router-dom";
import { Product } from "../types/Product";
import { useProducts } from "../context/useProducts";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { dispatch } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      dispatch({ type: "DELETE_PRODUCT", payload: product.id });
    }
  };

  const handleEdit = () => {
    navigate(`/edit/${product.id}`);
  };

  return (
    <div className="border p-4 rounded shadow flex flex-col justify-between h-full">
      <div>
        <h3 className="font-bold text-lg">{product.ten}</h3>
        <p>Giá: {product.gia.toLocaleString()} đ</p>
        <p>Danh mục: {product.danhMuc}</p>
        <p>Số lượng: {product.soLuong}</p>
        <p>Mô tả: {product.moTa}</p>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleEdit}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Sửa
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Xóa
        </button>
        <Link
          to={`/products/${product.id}`}
          className="bg-gray-500 text-white px-3 py-1 rounded"
        >
          Chi tiết
        </Link>
      </div>
    </div>
  );
}
