export interface IProduct {
  name: string
  description: string
  price: number
  is_active: boolean
}

export interface IPaginatedProducts {
  next: string
  prev: string
  results: IProduct[]
}
