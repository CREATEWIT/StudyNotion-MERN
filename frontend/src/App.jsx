
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Navbar from "./Components/common/Navbar";
import OpenRoute from "./Components/core/Auth/OpenRoute";
import PrivateRoute from "./Components/core/Auth/PrivateRoute";

import Login from "./pages/Login";
import ForgetPassword from "./pages/ForgetPassword";
import Signup from "./pages/Signup";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./pages/VerifyEmail.jsx";
import About from "./pages/About.jsx";

import MyProfile from "./Components/core/Dashboard/MyProfile";
import Dashboard from "./pages/Dashboard";
import Error from "./pages/Error";
import Settings from "./Components/core/Dashboard/Settings/index.jsx";

function App() {
  return (
    <div className="min-h-screen w-full bg-richblack-900 flex flex-col font-inter text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Public Routes */}
        <Route
          path="/signup"
          element={
            <OpenRoute>
              <Signup />
            </OpenRoute>
          }
        />

        <Route
          path="/login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        />

        <Route
          path="/forget-password"
          element={
            <OpenRoute>
              <ForgetPassword />
            </OpenRoute>
          }
        />

        <Route
          path="/update-password/:id"
          element={
            <OpenRoute>
              <UpdatePassword />
            </OpenRoute>
          }
        />

        <Route
          path="/verify-email"
          element={
            <OpenRoute>
              <VerifyEmail />
            </OpenRoute>
          }
        />

        <Route path="/about" element={<About />} />

        {/* Protected Dashboard Routes */}
        <Route
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >
          <Route
            path="/dashboard/my-profile"
            element={<MyProfile />}
          />

          <Route
            path="/dashboard/setting"
            element={<Settings />}
          />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}

export default App;
