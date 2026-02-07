import { useMutation } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { fetchPost } from "../../lib/api"

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: any) => fetchPost("", data),
    onSuccess: () => {
      toast.success("success")
    },
    onError: () => {
      toast.error("failed")
    },
  })
}
