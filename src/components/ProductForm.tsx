import { useState } from "react";
import { Product } from "../types/Product";

export default function ProductForm({
  initial,
  onSubmit,
}: {
  initial: Product;
  onSubmit: (data: Product) => void;
}) {
  const [form, setForm] = useState(initial);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4 max-w-lg"
    >
      <input
        type="text"
        placeholder="Tên sản phẩm"
        className="border p-2 w-full"
        value={form.ten}
        onChange={(e) => setForm({ ...form, ten: e.target.value })}
      />

      <textarea
        placeholder="Mô tả"
        className="border p-2 w-full"
        value={form.moTa}
        onChange={(e) => setForm({ ...form, moTa: e.target.value })}
      />

      <input
        type="number"
        placeholder="Giá"
        className="border p-2 w-full"
        value={form.gia}
        onChange={(e) => setForm({ ...form, gia: +e.target.value })}
      />

      <input
        type="number"
        placeholder="Số lượng"
        className="border p-2 w-full"
        value={form.soLuong}
        onChange={(e) => setForm({ ...form, soLuong: +e.target.value })}
      />

      <select
        className="border p-2 w-full"
        value={form.danhMuc}
        onChange={(e) => setForm({ ...form, danhMuc: e.target.value })}
      >
        <option value="">Chọn danh mục</option>
        <option>Điện tử</option>
        <option>Quần áo</option>
        <option>Đồ ăn</option>
        <option>Sách</option>
        <option>Khác</option>
      </select>

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Lưu
      </button>
    </form>
  );
}
