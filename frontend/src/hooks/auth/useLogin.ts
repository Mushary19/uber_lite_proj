import { useMutation } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { loginUser, registerNewUser } from "../../lib/apiRequests"
import { setToken } from "../../lib/auth"
import { IRegisterUser } from "../../types/auth"
import { extractErrorMessage } from "../../utils"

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

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: IRegisterUser) =>
      registerNewUser("/v1/auth/register/", data),
    onSuccess: () => {
      toast.success("Your account was successfully registered.")
    },
    onError: (err: any) => {
      toast.error(extractErrorMessage(err))
    },
  })
}
