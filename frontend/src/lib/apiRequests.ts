import { IRegisterUser } from "../types/auth"
import { IOrder } from "../types/order"
import { fetchGet, fetchPost } from "./api"

// Auth
export const loginUser = (url: string, data: any) => {
  return fetchPost(url, data)
}

export const registerNewUser = (url: string, data: IRegisterUser) => {
  return fetchPost<string, IRegisterUser>(url, data)
}

// Orders
export const loadOrders = (url: string) => {
  return fetchGet<IOrder[]>(url)
}
