import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import Customers from "../pages/dashboard/Customers";
import Vehicles from "../pages/dashboard/Vehicles";
import Policies from "../pages/dashboard/Policies";
import Claims from "../pages/dashboard/Claims";
import Payments from "../pages/dashboard/Payments";
import Documents from "../pages/dashboard/Documents";
import Reports from "../pages/dashboard/Reports";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

const roles = {
  all: ["ADMIN", "OFFICER", "CUSTOMER"],
  staff: ["ADMIN", "OFFICER"],
  admin: ["ADMIN"],
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route
            path="customers"
            element={
              <ProtectedRoute allowedRoles={roles.staff}>
                <Customers />
              </ProtectedRoute>
            }
          />
          <Route
            path="vehicles"
            element={
              <ProtectedRoute allowedRoles={roles.all}>
                <Vehicles />
              </ProtectedRoute>
            }
          />
          <Route
            path="policies"
            element={
              <ProtectedRoute allowedRoles={roles.all}>
                <Policies />
              </ProtectedRoute>
            }
          />
          <Route
            path="claims"
            element={
              <ProtectedRoute allowedRoles={roles.all}>
                <Claims />
              </ProtectedRoute>
            }
          />
          <Route
            path="payments"
            element={
              <ProtectedRoute allowedRoles={roles.all}>
                <Payments />
              </ProtectedRoute>
            }
          />
          <Route
            path="documents"
            element={
              <ProtectedRoute allowedRoles={roles.all}>
                <Documents />
              </ProtectedRoute>
            }
          />
          <Route
            path="reports"
            element={
              <ProtectedRoute allowedRoles={roles.admin}>
                <Reports />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
