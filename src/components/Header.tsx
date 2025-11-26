import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white px-6 py-4 flex justify-between">
      <h1 className="text-xl font-bold">Quản lý sản phẩm</h1>
      <nav className="space-x-4">
        <Link to="/">Trang chủ</Link>
        <Link to="/add">Thêm sản phẩm</Link>
      </nav>
    </header>
  );
}
