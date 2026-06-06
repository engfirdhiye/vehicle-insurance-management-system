import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCarSide,
  FaCheckCircle,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaShieldAlt,
} from "react-icons/fa";
import API from "../../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("admin1@gmail.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-slate-100 p-4 md:p-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-blue-950/15 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative flex min-h-[360px] flex-col overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 p-8 text-white md:p-12">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 shadow-lg shadow-blue-950/20 ring-1 ring-white/20 backdrop-blur">
              <FaShieldAlt className="text-3xl" />
            </div>

            <div>
              <h1 className="text-2xl font-bold leading-tight md:text-3xl">
                Vehicle Insurance
              </h1>
              <p className="text-sm font-semibold text-blue-100 md:text-base">
                Management System
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-14 max-w-lg">
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              Secure cover management for every vehicle.
            </h2>
            <p className="mt-6 text-base leading-8 text-blue-100 md:text-lg">
              Manage customers, policies, claims, documents, and premium payments
              from one trusted insurance dashboard.
            </p>
          </div>

          <div className="relative z-10 mt-8 grid gap-3 text-sm font-semibold text-blue-50 sm:grid-cols-3">
            {["Policy tracking", "Claims control", "Payment records"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10"
              >
                <FaCheckCircle className="text-cyan-200" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-auto pt-10">
            <div className="relative mx-auto h-44 max-w-md sm:h-52">
              <div className="absolute bottom-2 left-1/2 h-10 w-4/5 -translate-x-1/2 rounded-full bg-blue-950/40 blur-xl" />
              <div className="absolute bottom-8 left-1/2 flex h-28 w-72 -translate-x-1/2 items-center justify-center rounded-[2rem] bg-white/95 text-blue-950 shadow-2xl shadow-blue-950/40 sm:h-32 sm:w-96">
                <FaCarSide className="text-8xl sm:text-9xl" />
              </div>
              <div className="absolute bottom-5 left-1/2 h-5 w-80 -translate-x-1/2 rounded-full bg-sky-200/25 sm:w-[27rem]" />
              <div className="absolute bottom-3 left-[24%] h-12 w-12 rounded-full border-8 border-blue-950 bg-slate-100 shadow-inner sm:left-[20%]" />
              <div className="absolute bottom-3 right-[24%] h-12 w-12 rounded-full border-8 border-blue-950 bg-slate-100 shadow-inner sm:right-[20%]" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center bg-white px-6 py-10 md:px-12 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                Sign in
              </p>
              <h2 className="mt-3 text-4xl font-bold text-slate-950">
                Welcome Back &#128075;
              </h2>
              <p className="mt-3 text-slate-500">
                Enter your credentials to access your dashboard.
              </p>
            </div>

            {error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Email
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 text-slate-800 outline-none transition focus:border-blue-700 focus:bg-white focus:ring-4 focus:ring-blue-100"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-900"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <label className="flex items-center gap-2 font-semibold text-slate-600">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-blue-900 focus:ring-blue-700"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-left font-bold text-blue-900 transition hover:text-blue-700 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <button className="w-full rounded-2xl bg-blue-900 px-6 py-4 text-base font-bold text-white shadow-lg shadow-blue-950/20 transition hover:bg-blue-800">
                Login
              </button>

              <p className="text-center text-sm text-slate-600">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="font-bold text-blue-900 transition hover:text-blue-700 hover:underline"
                >
                  Register here
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
