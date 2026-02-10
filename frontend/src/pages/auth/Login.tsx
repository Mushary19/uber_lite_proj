import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useLogin } from "../../hooks/auth/useLogin"

export function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const { mutate: login, error, isPending, isSuccess } = useLogin()

  // const loginMutation = useMutation({
  //   mutationFn: async (credentials: { email: string; password: string }) => {
  //     const { data } = await api.post("/auth/login", credentials)
  //     return data
  //   },
  //   onSuccess: (data) => {
  //     setToken(data.access_token)
  //     navigate("/orders")
  //   },
  // })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login({ email, password })
  }

  useEffect(() => {
    if (isSuccess) navigate("/orders")
  }, [isSuccess])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full p-8 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-6">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm">
              {(error as any).response?.data?.error || "Login failed"}
            </p>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-4 text-sm text-center">
          Don't have an account?{" "}
          <Link to="/auth/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
