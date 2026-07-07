import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../services/api"

function Register() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    full_name: "",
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

      await API.post("/auth/register", formData)

      alert("Registered Successfully")

      navigate("/")

    } catch (error) {
      console.log(error)
      alert("Registration Failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg outline-none"
          />

          <button
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-4">
          Already have account?
          <Link to="/" className="text-blue-600 ml-2">
            Login
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Register