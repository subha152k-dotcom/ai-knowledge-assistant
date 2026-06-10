import { Routes, Route } from "react-router-dom";
import Notifications from "../pages/Notifications";
import ProtectedRoute from "../components/ProtectedRoute";
import ChangePassword from "../pages/ChangePassword";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Documents from "../pages/Documents";
import Chat from "../pages/Chat";
import Analytics from "../pages/Analytics";
import Profile from "../pages/Profile";
import Admin from "../pages/Admin";
import Reports from "../pages/Reports";
import Users from "../pages/Users";
import AuditLogs from "../pages/AuditLogs";
import Settings from "../pages/Settings";
import Help from "../pages/Help";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/documents"
        element={<Documents />}
      />

      <Route
        path="/chat"
        element={<Chat />}
      />

      <Route
        path="/analytics"
        element={<Analytics />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

      <Route
        path="/admin"
        element={<Admin />}
      />

      <Route
        path="/reports"
        element={<Reports />}
      />

      <Route
        path="/users"
        element={<Users />}
      />

      <Route
        path="/audit"
        element={<AuditLogs />}
      />

      <Route
        path="/settings"
        element={<Settings />}
      />

      <Route
        path="/help"
        element={<Help />}
      />

      <Route
        path="*"
        element={<NotFound />}
      />

      <Route
  path="/change-password"
  element={<ChangePassword />}
/>

<Route
  path="/notifications"
  element={<Notifications />}
/>

    </Routes>
  );
}

export default AppRoutes;