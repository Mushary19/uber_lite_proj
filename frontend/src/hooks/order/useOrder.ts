import { useMutation, useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { createOrder, loadOrders } from "../../lib/apiRequests"
import { IOrderPayload } from "../../types/order"
import { extractErrorMessage } from "../../utils"

export const useLoadOrder = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: () => loadOrders("/v1/orders/"),
  })
}

export const useCreateOrder = () => {
  return useMutation({
    mutationFn: ({
      body,
      idempotencyKey,
    }: {
      body: IOrderPayload
      idempotencyKey: string
    }) => createOrder("/v1/orders/", body, idempotencyKey),
    onSuccess: () => {
      toast.success("Your order was successfully placed.")
    },
    onError: (err: any) => toast.error(extractErrorMessage(err)),
  })
}
