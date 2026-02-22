import { useQuery } from "@tanstack/react-query"
import { loadProducts } from "../../lib/apiRequests"

export const useLoadProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => loadProducts("/v1/products/"),
  })
}
