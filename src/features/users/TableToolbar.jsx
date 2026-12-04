
import { useEffect, useState } from "react"
import { Search, X, Users } from "lucide-react"
import { useDebounce } from "../../hooks/useDebounce"

export default function TableToolbar({
  tableParams,
  updateParams,
  total = 0,
}) {
  const [searchInput, setSearchInput] = useState(tableParams.q)

  const debouncedSearch = useDebounce(searchInput, 400)

  useEffect(() => {
    if (debouncedSearch !== tableParams.q) {
      updateParams({ q: debouncedSearch })
    }
  }, [debouncedSearch, tableParams.q, updateParams])

  const clearSearch = () => {
    setSearchInput("")
    updateParams({ q: "" })
  }

  const handleGenderChange = (event) => {
    setSearchInput("")
    updateParams({
      gender: event.target.value,
      q: "",
    })
  }

  const start = total === 0
    ? 0
    : (tableParams.page - 1) * tableParams.pageSize + 1

  const end = Math.min(
    tableParams.page * tableParams.pageSize,
    total
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            size={19}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search members..."
            aria-label="Search members"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          />

          {searchInput && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            value={tableParams.gender}
            onChange={handleGenderChange}
            aria-label="Filter members by gender"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-600"
          >
            <option value="">All genders</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>

          <select
            value={tableParams.pageSize}
            onChange={(event) =>
              updateParams({
                pageSize: Number(event.target.value),
              })
            }
            aria-label="Members per page"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-600"
          >
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
            <option value="50">50 per page</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Users size={16} className="text-emerald-700" />
          <span>
            Showing <strong className="text-slate-800">{start}–{end}</strong>{" "}
            of <strong className="text-slate-800">{total}</strong> members
            {tableParams.q && (
              <> for "{tableParams.q}"</>
            )}
          </span>
        </div>

        {(tableParams.q || tableParams.gender) && (
          <span className="text-xs text-emerald-700">
            {tableParams.q
              ? "Search results"
              : `${tableParams.gender} members`}
          </span>
        )}
      </div>

      <p className="text-xs text-slate-400">
        Search and gender filtering are separate operations in this API.
        Using one will clear the other.
      </p>
    </div>
  )
}
