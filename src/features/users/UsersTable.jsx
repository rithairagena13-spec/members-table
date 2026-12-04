
import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { RefreshCw, Users } from "lucide-react"
import { useUsers, userKeys } from "./queries"
import { fetchUsers } from "../../api/users"
import SortableHeader from "./SortableHeader"
import TableToolbar from "./TableToolbar"
import TablePagination from "./TablePagination"
import ErrorState from "../../components/ErrorState"
import EmptyState from "../../components/EmptyState"

function TableSkeleton() {
  return Array.from({ length: 8 }, (_, index) => (
    <tr key={index} className="animate-pulse">
      {Array.from({ length: 6 }, (_, cell) => (
        <td key={cell} className="px-5 py-5">
          <div className="h-4 rounded bg-slate-200" />
        </td>
      ))}
    </tr>
  ))
}

export default function UsersTable({
  tableParams,
  updateParams,
}) {
  const queryClient = useQueryClient()

  const { data, isPending, isFetching, isError, error, refetch, isPlaceholderData } =
    useUsers(tableParams)

  const users = data?.users || []
  const total = data?.total || 0
  const totalPages = Math.ceil(total / tableParams.pageSize)

  useEffect(() => {
    if (data && tableParams.page < totalPages) {
      const nextParams = {
        ...tableParams,
        page: tableParams.page + 1,
      }

      queryClient.prefetchQuery({
        queryKey: userKeys.list(nextParams),
        queryFn: () => fetchUsers(nextParams),
      })
    }
  }, [data, tableParams, totalPages, queryClient])

  const columns = [
    { label: "Member", sortKey: "firstName" },
    { label: "Email", sortKey: "email" },
    { label: "Phone", sortKey: "phone" },
    { label: "Age", sortKey: "age" },
    { label: "Gender", sortKey: "gender" },
    { label: "Company", sortKey: "company" },
  ]

  const clearFilters = () => {
    updateParams({
      q: "",
      gender: "",
    })
  }

  if (isPending) {
    return (
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-[850px] w-full">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.label}
                  className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <TableSkeleton />
          </tbody>
        </table>
      </div>
    )
  }

  if (isError && !data) {
    return (
      <ErrorState onRetry={refetch} />
    )
  }

  if (!users.length) {
    return (
      <EmptyState onClear={clearFilters} />
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-5">
        <TableToolbar
          tableParams={tableParams}
          updateParams={updateParams}
          total={total}
        />
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2">
          <Users size={17} className="text-emerald-700" />
          <h2 className="font-semibold text-slate-800">
            Members Directory
          </h2>
        </div>

        {isFetching && (
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <RefreshCw size={13} className="animate-spin" />
            Updating...
          </span>
        )}
      </div>

      {isError && (
        <div role="alert" className="mx-5 mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error?.message || "Unable to refresh members. Showing previous data."}
          <button
            type="button"
            onClick={() => refetch()}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className={`min-w-[950px] w-full text-sm transition-opacity ${
          isPlaceholderData ? "opacity-50" : "opacity-100"
        }`}>
          <thead className="border-y border-slate-100 bg-slate-50">
            <tr>
              {columns.map((column) => (
                <SortableHeader
                  key={column.sortKey}
                  label={column.label}
                  sortKey={column.sortKey}
                  tableParams={tableParams}
                  updateParams={updateParams}
                />
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr
                key={user.id}
                className="transition hover:bg-emerald-50/40"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-800">
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs text-slate-400">
                        ID: {user.id}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {user.email}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {user.phone}
                </td>

                <td className="px-5 py-4 font-medium text-slate-700">
                  {user.age}
                </td>

                <td className="px-5 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                    user.gender === "female"
                      ? "bg-purple-50 text-purple-700"
                      : "bg-blue-50 text-blue-700"
                  }`}>
                    {user.gender}
                  </span>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {user.company?.name || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-5">
        <TablePagination
          page={tableParams.page}
          pageSize={tableParams.pageSize}
          total={total}
          onPageChange={(page) => updateParams({ page })}
        />
      </div>
    </div>
  )
}
