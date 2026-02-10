import { IProduct } from "./product"
import { IUser } from "./user"

export interface IOrderItem {
  product: IProduct
  quantity: number
  unit_price: number
}

export interface IOrder {
  user: IUser
  order_item: IOrderItem[]
  status: string
  total_amount: number
}
