import { useQuery } from "@tanstack/react-query"
import { loadInventories } from "../../lib/apiRequests"

export const useLoadInventories = () => {
  return useQuery({
    queryKey: ["inventories"],
    queryFn: () => loadInventories("/v1/inventories/"),
  })
}
