
import { useCallback, useEffect, useState } from "react"

const DEFAULT_PARAMS = {
  page: 1,
  pageSize: 10,
  sortBy: "firstName",
  order: "asc",
  q: "",
  gender: "",
}

function readParams() {
  const params = new URLSearchParams(window.location.search)

  return {
    page: Math.max(1, Number(params.get("page")) || 1),
    pageSize: [10, 20, 50].includes(Number(params.get("pageSize")))
      ? Number(params.get("pageSize"))
      : 10,
    sortBy: params.get("sortBy") || DEFAULT_PARAMS.sortBy,
    order: params.get("order") === "desc" ? "desc" : "asc",
    q: params.get("q") || "",
    gender: params.get("gender") || "",
  }
}

export function useTableParams() {
  const [tableParams, setTableParams] = useState(readParams)

  useEffect(() => {
    const handlePopState = () => {
      setTableParams(readParams())
    }

    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("popstate", handlePopState)
    }
  }, [])

  const updateParams = useCallback((changes) => {
    setTableParams((current) => {
      const next = {
        ...current,
        ...changes,
      }

      if (!("page" in changes)) {
        next.page = 1
      }

      const params = new URLSearchParams()

      Object.entries(next).forEach(([key, value]) => {
        if (value !== "" && value !== DEFAULT_PARAMS[key]) {
          params.set(key, value)
        }
      })

      const query = params.toString()
      const newUrl = query
        ? `${window.location.pathname}?${query}`
        : window.location.pathname

      window.history.pushState({}, "", newUrl)

      return next
    })
  }, [])

  return {
    tableParams,
    updateParams,
  }
}
