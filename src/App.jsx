
import {
  Users,
  LayoutDashboard,
  UserRound,
  Bell,
  Search,
  ChevronRight,
} from "lucide-react"
import { useTableParams } from "./hooks/useTableParams"
import UsersTable from "./features/users/UsersTable"

export default function App() {
  const { tableParams, updateParams } = useTableParams()

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#143D23] text-white shadow-lg">
        <div className="mx-auto flex min-h-16 max-w-[1500px] items-center justify-between gap-3 px-3 sm:min-h-18 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 sm:h-10 sm:w-10">
              <Users size={21} />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-bold tracking-wide sm:text-lg">
                Abanyamuryango
              </h1>
              <p className="text-[9px] uppercase tracking-[1.5px] text-emerald-200 sm:text-[10px] sm:tracking-[2px]">
                Cooperative Management
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-emerald-100 md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              System Online
            </span>

            <button
              type="button"
              aria-label="Notifications"
              className="rounded-lg p-2 transition hover:bg-white/10"
            >
              <Bell size={19} />
            </button>

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B7791F] text-xs font-bold sm:h-9 sm:w-9 sm:text-sm">
              AM
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1500px]">
        <aside className="hidden min-h-[calc(100vh-72px)] w-60 shrink-0 border-r border-slate-200 bg-white p-5 lg:block">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3 font-semibold text-emerald-800">
              <LayoutDashboard size={19} />
              <span className="text-sm">Dashboard</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500">
              <UserRound size={19} />
              <span>Members Directory</span>
            </div>
          </nav>

          <div className="mt-12 rounded-2xl bg-[#143D23] p-4 text-white">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
              <Users size={19} />
            </div>

            <p className="text-sm font-semibold">
              Member Management
            </p>

            <p className="mt-2 text-xs leading-5 text-emerald-100/80">
              Manage and explore cooperative member information in one place.
            </p>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-5 text-xs text-slate-400">
            Abanyamuryango v1.0
            <p className="mt-1">Kigali Cooperative</p>
          </div>
        </aside>

        <main className="min-w-0 w-full flex-1 px-3 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-10">
          <div className="mb-6 flex min-w-0 flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
                <span>Dashboard</span>
                <ChevronRight size={13} />
                <span className="font-medium text-emerald-700">
                  Members
                </span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Members Directory
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                View, search, sort and manage cooperative member information.
                All member records are retrieved from the DummyJSON API.
              </p>
            </div>

            <div className="flex w-fit max-w-full items-center gap-2 rounded-xl border border-emerald-100 bg-white px-3 py-2.5 shadow-sm sm:px-4 sm:py-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <Search size={17} />
              </div>

              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                  Data source
                </p>
                <p className="text-xs font-semibold text-slate-700">
                  DummyJSON API
                </p>
              </div>
            </div>
          </div>

          <section className="mb-6 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm text-slate-500">
                    Directory
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                    All Members
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Centralized member records
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 sm:h-12 sm:w-12">
                  <Users size={23} />
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm text-slate-500">
                    Data management
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                    Real-time fetching
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Powered by TanStack Query
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#B7791F] sm:h-12 sm:w-12">
                  <LayoutDashboard size={23} />
                </div>
              </div>
            </div>
          </section>

          <div className="min-w-0 w-full">
            <UsersTable
              tableParams={tableParams}
              updateParams={updateParams}
            />
          </div>

          <footer className="mt-8 flex min-w-0 flex-col justify-between gap-2 border-t border-slate-200 py-5 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 Abanyamuryango Cooperative Management.</p>
            <p>Built with React & TanStack Query</p>
          </footer>
        </main>
      </div>
    </div>
  )
}
