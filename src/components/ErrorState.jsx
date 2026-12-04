
import { AlertCircle, RefreshCw } from "lucide-react"

export default function ErrorState({ onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50/50 px-6 py-14 text-center"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertCircle size={28} />
      </div>

      <h3 className="text-lg font-semibold text-slate-800">
        Unable to load members
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        Something went wrong while retrieving member information.
        Please check your connection and try again.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <RefreshCw size={16} />
        Try again
      </button>
    </div>
  )
}
