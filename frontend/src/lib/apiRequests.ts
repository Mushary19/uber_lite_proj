import { fetchPost } from "./api"

export const loginUser = (url: string, data: any) => {
  return fetchPost(url, data)
}
