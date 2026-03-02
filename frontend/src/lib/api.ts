import axios, { AxiosRequestConfig, AxiosResponse } from "axios"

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

      const requestUrl = error.config?.url || ""

      const authEndpoints = [
        "/token",
        "/register",
        "/login",
        "/auth/login",
        "/auth/register",
      ]
      const isAuthEndpoint = authEndpoints.some((endpoint) =>
        requestUrl.includes(endpoint),
      )

      if (!isAuthEndpoint) {
        localStorage.removeItem("access_token")
        window.location.href = "/auth/login"
      }
    }
    return Promise.reject(error)
  },
)

export const fetchGet = async <T>(
  url: string,
  params?: Record<string, any>,
): Promise<T> => {
  const response: AxiosResponse<T> = await api.get(url, { params })
  return response.data
}

export const fetchPost = async <T, B>(
  url: string,
  body: B,
  config?: AxiosRequestConfig,
): Promise<T> => {
  const response: AxiosResponse<T> = await api.post(url, body, config)
  return response.data
}
export const fetchPatch = async <T, B>(url: string, body: B): Promise<T> => {
  const response: AxiosResponse<T> = await api.patch(url, body)
  return response.data
}
export const fetchDelete = async <T>(url: string): Promise<T> => {
  const response: AxiosResponse<T> = await api.delete(url)
  return response.data
}
