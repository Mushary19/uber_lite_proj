import { IProduct } from "./product"

export interface IInventory {
  product: IProduct
  quantity: number
}

export interface IPaginatedInventory {
  prev: string
  next: string
  results: IInventory[]
}
