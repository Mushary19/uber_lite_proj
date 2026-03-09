import { IUser } from "./user"

// export interface IOrderItem {
//   product: IProduct
//   quantity: number
//   unit_price: number
// }

export interface IOrder {
  id?: number
  user: IUser
  items: IOrderItem[]
  status: string
  total_amount: number
}

export interface IOrderItem {
  product_id: number
  quantity: number
}

export interface IOrderPayload {
  items: IOrderItem[]
  payment_method_id?: string
}

export interface IOrderCancelPayload {
  product_id: number
}

export interface IPaginatedOrders {
  prev: string
  next: string
  results: IOrder[]
}
