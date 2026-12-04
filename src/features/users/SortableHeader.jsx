
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react"

export default function SortableHeader({
  label,
  sortKey,
  tableParams,
  updateParams,
}) {
  const active = tableParams.sortBy === sortKey

  const handleSort = () => {
    updateParams({
      sortBy: sortKey,
      order: active && tableParams.order === "asc" ? "desc" : "asc",
    })
  }

  return (
    <th
      scope="col"
      aria-sort={
        active
          ? tableParams.order === "asc"
            ? "ascending"
            : "descending"
          : "none"
      }
      className="px-5 py-4 text-left"
    >
      <button
        type="button"
        onClick={handleSort}
        className="inline-flex items-center gap-2 font-semibold text-slate-600 transition hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
      >
        {label}

        {active ? (
          tableParams.order === "asc" ? (
            <ChevronUp size={15} />
          ) : (
            <ChevronDown size={15} />
          )
        ) : (
          <ChevronsUpDown size={15} />
        )}
      </button>
    </th>
  )
}
