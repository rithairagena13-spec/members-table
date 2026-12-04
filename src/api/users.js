import { apiFetch } from "./client"

const FIELDS = "firstName,lastName,email,phone,age,gender,company,address"

export async function fetchUsers({
  page = 1,
  pageSize = 10,
  sortBy = "firstName",
  order = "asc",
  q = "",
  gender = "",
}) {
  const params = new URLSearchParams({
    limit: pageSize,
    skip: (page - 1) * pageSize,
    select: FIELDS,
  })

  if (q.trim()) {
    params.set("q", q.trim())
    return apiFetch(`/users/search?${params}`)
  }

  if (gender) {
    params.set("key", "gender")
    params.set("value", gender)
    return apiFetch(`/users/filter?${params}`)
  }

  params.set("sortBy", sortBy)
  params.set("order", order)

  return apiFetch(`/users?${params}`)
}