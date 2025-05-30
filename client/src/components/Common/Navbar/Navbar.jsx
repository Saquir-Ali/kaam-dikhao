import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkLogin,
  logoutUser,
} from "../../../../features/authentication/authActions";
import "../../../styles/index.css";

import nextLayerLogo from "../../../assets/navbar-logo.png";
import { FaUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";

export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const usernames = ["mosin", "paras", "shoaib", "saquir", "vishal"];
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    dispatch(checkLogin());
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prevIndex) => (prevIndex + 1) % usernames.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    try {
      const resultAction = await dispatch(logoutUser());
      console.log(resultAction)
      const response = resultAction.payload;

      if (response?.message) {
        toast.success(response.message);
      } else {
        toast.success("Logged out successfully.");
      }
    } catch (error) {
      toast.error(error?.message || "Logout failed.");
    }
  };

  const statusUser = usernames[statusIndex];
  const statusMessage = (
    <span>
      <span className="navbar-status-username">{statusUser}</span> created their
      portfolio...
    </span>
  );

  return (
    <nav className="navbar fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-full px-4 md:px-6">
        {/* Logo and Name */}
        <Link
          to="/"
          className="navbar-logo flex items-center"
          aria-label="NextLayer Home"
        >
          {/* Logo Image */}
          <img
            src={nextLayerLogo}
            alt="NextLayer Logo"
            className="h-12 md:h-14"
          />
          {/* NextLayer Text */}
          <span
            className="
              text-lg md:text-xl font-bold
              bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-500
              bg-clip-text text-transparent
              tracking-wide
              drop-shadow-md
            "
            style={{
              textShadow: "0 0 8px rgba(6, 182, 212, 0.7)",
            }}
          >
            NextLayer
          </span>
        </Link>

        {/* Status Message */}
        <div className="navbar-status-container hidden md:block">
          <div className="navbar-status">{statusMessage}</div>
        </div>

        {/* Auth Buttons */}
        <div className="navbar-buttons">
          {user ? (
            <div className="relative group flex items-center space-x-3 pr-2">
              {/* Greeting */}
              <span className="hidden md:inline text-cyan-300 text-sm">
                Hello, <strong>{user?.username || "User"}</strong>
              </span>

              {/* Profile Icon */}
              <FaUserCircle className="text-4xl text-cyan-300 hover:text-cyan-100 transition-colors duration-200 cursor-pointer p-1" />

              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-44 bg-gray-800 border border-cyan-700 rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-1 transition-all duration-200 z-50">
                <Link
                  to="/dashboard/templates"
                  className="block px-4 py-2 text-sm text-cyan-100 hover:bg-cyan-700/30"
                >
                  Your Dashboard
                </Link>
                <Link
                  to="/feedback"
                  className="block px-4 py-2 text-sm text-cyan-100 hover:bg-cyan-700/30"
                >
                  Feedback
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-200 hover:bg-red-700/30"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/auth/login" aria-label="Login Page">
              <button className="navbar-button-outline">Log In</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
