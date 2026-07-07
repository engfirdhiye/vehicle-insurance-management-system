import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/dashboard"
import Customers from "./pages/Customers"
import Vehicles from "./pages/Vehicles"
import ProtectedRoute from "./routes/ProtectedRoute"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route
          path="/"
          element={<Login />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Customers */}
        <Route
          path="/customers"
          element={
            <ProtectedRoute>
              <Customers />
            </ProtectedRoute>
          }
        />

        <Route
  path="/vehicles"
  element={
    <ProtectedRoute>
      <Vehicles />
    </ProtectedRoute>
  }
/>

      </Routes>

    </BrowserRouter>
  )
}

export default App