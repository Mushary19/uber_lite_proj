import { useQuery } from "@tanstack/react-query"
import { loadOrders } from "../../lib/apiRequests"

export const useLoadOrder = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => loadOrders("/v1/orders/"),
  })
}
