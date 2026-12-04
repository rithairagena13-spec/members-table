
import { SearchX, RotateCcw } from "lucide-react"

export default function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
        <SearchX size={30} />
      </div>

      <h3 className="text-lg font-semibold text-slate-800">
        No members found
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        We couldn't find any members matching your search or filter.
        Try adjusting your search criteria.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <RotateCcw size={16} />
        Clear search and filters
      </button>
    </div>
  )
}
