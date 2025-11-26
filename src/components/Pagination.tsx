export default function Pagination({ page, totalPages, setPage }: any) {
  return (
    <div className="flex items-center gap-4 mt-4">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-3 py-1 border"
      >
        Prev
      </button>

      <span>Trang {page} / {totalPages}</span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        className="px-3 py-1 border"
      >
        Next
      </button>
    </div>
  );
}
