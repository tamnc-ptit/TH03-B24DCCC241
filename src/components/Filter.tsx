export default function Filter({ category, setCategory }: any) {
  const categories = ["Tất cả", "Điện tử", "Quần áo", "Đồ ăn", "Sách", "Khác"];

  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="border p-2 mb-4"
    >
      {categories.map((c) => (
        <option key={c}>{c}</option>
      ))}
    </select>
  );
}
