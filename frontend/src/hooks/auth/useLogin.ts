import { useMutation } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { loginUser } from "../../lib/apiRequests"
import { setToken } from "../../lib/auth"

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: any) => loginUser("/token/", data),
    onSuccess: (data: any) => {
      setToken(data.access)
      toast.success("Welcome!")
    },
    onError: (err: any) => {
      console.log(err)
      toast.error(err?.response?.data?.detail || err?.response?.data?.error)
    },
  })
}
