export const extractErrorMessage = (error: any) => {
  const data = error?.response?.data

  if (!data) return "Something went wrong"

  if (typeof data === "object") {
    const firstKey = Object.keys(data)[0]
    const value = data[firstKey]

    if (Array.isArray(value)) {
      return value[0]
    }

    if (typeof value === "string") return value
  }

  return "Something went wrong"
}
