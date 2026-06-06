import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaCarSide, FaEye, FaEyeSlash, FaUserPlus } from "react-icons/fa";
import API from "../../services/api";

const initialFormData = {
  full_name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "CUSTOMER",
};

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }

    try {
      setLoading(true);
      await API.post("/auth/register", {
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
      setFormData(initialFormData);
      setMessage({
        type: "success",
        text: "Account created successfully. You can now login.",
      });
    } catch (error) {
      console.log(error);
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Registration failed.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-blue-950/10 md:min-h-[calc(100vh-4rem)] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-blue-950 p-8 text-white md:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-950 shadow-lg">
              <FaCarSide className="text-3xl" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Motor Cover</h2>
              <p className="text-sm text-blue-200">Vehicle Insurance System</p>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
              Insurance made organized
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight">
              Manage policies, claims, vehicles, and payments in one place.
            </h1>
            <p className="mt-5 leading-7 text-blue-100">
              Create your account to access secure vehicle insurance services,
              track customer records, and manage daily operations with confidence.
            </p>
          </div>

          <div className="mt-10 grid gap-4">
            {[
              "Centralized customer and vehicle records",
              "Fast policy and premium payment tracking",
              "Clear claims and document management",
            ].map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl border border-blue-800 bg-blue-900/60 px-5 py-4 text-sm font-semibold text-blue-50"
              >
                {benefit}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-xl">
            <div className="mb-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-900">
                <FaUserPlus className="text-xl" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900">Create Account</h1>
              <p className="mt-2 text-slate-500">
                Register to access vehicle insurance services
              </p>
            </div>

            {message && (
              <div
                className={`mb-5 rounded-2xl px-4 py-3 text-sm font-semibold ${
                  message.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  placeholder="Enter full name"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create password"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-900"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm password"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-900"
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Role</label>
                <select
                  name="role"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="CUSTOMER">CUSTOMER</option>
                  <option value="OFFICER">OFFICER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <button
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-900 px-6 py-3 font-bold text-white shadow-lg shadow-blue-950/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={loading}
              >
                <FaUserPlus />
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-3 text-center text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
              <span>Already have an account?</span>
              <div className="flex justify-center gap-3">
                <Link className="font-bold text-blue-900 hover:text-blue-700" to="/login">
                  Login
                </Link>
                {message?.type === "success" && (
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="font-bold text-blue-900 hover:text-blue-700"
                  >
                    Go to Login
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
