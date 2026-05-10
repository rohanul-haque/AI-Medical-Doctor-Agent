import HomePage from "@/pages/HomePage";
import { Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

import AIDoctorPage from "./pages/AIDoctorPage";
import CallPage from "./pages/CallPage";
import DashboardPage from "./pages/DashboardPage";
import ForgetPasswordPage from "./pages/ForgetPasswordPage";
import LoginPage from "./pages/LoginPage";
import ReportsPage from "./pages/ReportsPage";
import SettingPage from "./pages/SettingPage";
import SignupPage from "./pages/SignupPage";

const App = () => {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/" element={<HomePage />} />

      {/* AUTH ROUTES */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      <Route
        path="/signup"
        element={
          <PublicRoute>
            <SignupPage />
          </PublicRoute>
        }
      />

      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgetPasswordPage />
          </PublicRoute>
        }
      />

      {/* PROTECTED ROUTES */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/ai-doctors"
        element={
          <ProtectedRoute>
            <AIDoctorPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/call/:id"
        element={
          <ProtectedRoute>
            <CallPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/reports"
        element={
          <ProtectedRoute>
            <ReportsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard/settings"
        element={
          <ProtectedRoute>
            <SettingPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
