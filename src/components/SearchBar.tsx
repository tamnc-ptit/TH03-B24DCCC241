export default function SearchBar({ value, onChange }: any) {
  return (
    <input
      type="text"
      placeholder="Tìm sản phẩm..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border p-2 w-full mb-4"
    />
  );
}
