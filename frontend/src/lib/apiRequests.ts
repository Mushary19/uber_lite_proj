import { IRegisterUser } from "../types/auth"
import { IPaginatedInventory } from "../types/invetory"
import {
  IOrderCancelPayload,
  IOrderPayload,
  IPaginatedOrders,
} from "../types/order"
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
  return fetchGet<IPaginatedOrders>(url)
}

export const createOrder = (
  url: string,
  body: IOrderPayload,
  idempotencyKey: string,
) => {
  return fetchPost<{}, IOrderPayload>(url, body, {
    headers: {
      "Idempotency-Key": idempotencyKey,
    },
  })
}

export const cancelOrder = (url: string, body: IOrderCancelPayload) => {
  return fetchPost<{}, IOrderCancelPayload>(url, body)
}

// Products
export const loadProducts = (url: string) => {
  return fetchGet<IPaginatedInventory>(url)
}

// Inventories
export const loadInventories = (url: string) => {
  return fetchGet<IPaginatedInventory>(url)
}
