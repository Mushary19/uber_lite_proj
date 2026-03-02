import { IUser } from "./user"

// export interface IOrderItem {
//   product: IProduct
//   quantity: number
//   unit_price: number
// }

export interface IOrder {
  user: IUser
  order_item: IOrderItem[]
  status: string
  total_amount: number
}

export interface IOrderItem {
  product_id: number
  quantity: number
}

export interface IOrderPayload {
  items: IOrderItem[]
}

export interface IOrderCancelPayload {
  product_id: number
}
