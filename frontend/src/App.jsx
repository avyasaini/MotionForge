// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./views/LandingPage";
import LoginPage from "./views/LoginPage";
import SignupPage from "./views/SignupPage";
import CreatePage from "./views/CreatePage";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./views/DashboardLayout"; // Import the new layout
import DashboardPage from "./views/DashboardPage"; // Import the new User Hub page

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Application Routes */}
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="User Hub" element={<DashboardPage />} />
          <Route path="create" element={<CreatePage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
