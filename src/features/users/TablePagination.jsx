
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function TablePagination({
  page,
  pageSize,
  total,
  onPageChange,
}) {
  const totalPages = Math.ceil(total / pageSize)

  const getPages = () => {
    const pages = []

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        Math.abs(i - page) <= 1
      ) {
        pages.push(i)
      } else if (
        pages[pages.length - 1] !== "..."
      ) {
        pages.push("...")
      }
    }

    return pages
  }

  if (totalPages <= 1) return null

  return (
    <nav
      aria-label="Members table pagination"
      className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5"
    >
      <p className="text-sm text-slate-500">
        Page <strong className="text-slate-800">{page}</strong> of{" "}
        <strong className="text-slate-800">{totalPages}</strong>
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Go to previous page"
          className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {getPages().map((item, index) =>
          item === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 text-slate-400"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-label={`Go to page ${item}`}
              aria-current={page === item ? "page" : undefined}
              className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
                page === item
                  ? "bg-emerald-800 text-white shadow-sm"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
              }`}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Go to next page"
          className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  )
}
