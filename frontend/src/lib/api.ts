import axios, { AxiosResponse } from "axios"

const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api`

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log(error)
      localStorage.removeItem("access_token")
      window.location.href = "/auth/login"
    }
    return Promise.reject(error)
  },
)

export const fetchGet = async <T>(
  url: string,
  params?: Record<string, any>,
): Promise<T> => {
  const response: AxiosResponse<T> = await axios.get(url, { params })
  return response.data
}

export const fetchPost = async <T, B>(url: string, body: B): Promise<T> => {
  const response: AxiosResponse<T> = await axios.post(url, body)
  return response.data
}
export const fetchPatch = async <T, B>(url: string, body: B): Promise<T> => {
  const response: AxiosResponse<T> = await axios.patch(url, body)
  return response.data
}
export const fetchDelete = async <T>(url: string): Promise<T> => {
  const response: AxiosResponse<T> = await axios.delete(url)
  return response.data
}
