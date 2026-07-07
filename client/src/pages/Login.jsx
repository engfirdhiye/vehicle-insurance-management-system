import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../services/api"
import { AuthContext } from "../context/AuthContext"

function Login() {

  const navigate = useNavigate()

  const { setUser } = useContext(AuthContext)

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const res = await API.post("/auth/login", formData)

      localStorage.setItem("token", res.data.token)

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      )

      setUser(res.data.user)

      navigate("/dashboard")

    } catch (error) {
      console.log(error)
      alert("Login Failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Vehicle Insurance
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <button
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-4">
          Don't have account?
          <Link to="/register" className="text-blue-600 ml-2">
            Register
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login