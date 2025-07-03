import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkLogin,
  logoutUser,
} from "../../../../features/authentication/authActions";
import "../../../styles/index.css";

import { FaChevronDown, FaUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";

export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const usernames = ["mosin", "paras", "shoaib", "saquir", "vishal"];
  const [statusIndex, setStatusIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    dispatch(checkLogin());
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prevIndex) => (prevIndex + 1) % usernames.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      const resultAction = await dispatch(logoutUser());
      console.log(resultAction);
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
            src="/nextlayer.png"
            alt="NextLayer Logo"
            className="h-8 md:h-10"
          />
          {/* NextLayer Text */}
          <span
            className="
              text-lg md:text-xl font-bold
              bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-500
              bg-clip-text text-transparent
              tracking-wide
              drop-shadow-md ml-2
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
        <div className="navbar-buttons" ref={dropdownRef}>
          {user ? (
            <div className="relative flex items-center space-x-3 pr-2">
              <span className="hidden md:inline text-cyan-300 text-sm">
                Hello, <strong>{user?.username || "User"}</strong>
              </span>

              {/* Icon that toggles dropdown */}
              <div
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 text-cyan-300 cursor-pointer hover:text-cyan-100 transition-colors duration-200 p-1"
              >
                  <FaUserCircle className="text-3xl" /> {" "}
                <FaChevronDown
                  className={`text-sm mt-1 transition-transform duration-300 ${
                    dropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </div>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-40 mr-4 w-48 bg-gray-800/80 backdrop-blur border border-cyan-600/50 rounded-lg shadow-2xl z-50 animate-fadeIn ring-1 ring-cyan-400/10">
                  <div className="absolute -top-2 right-4 w-3 h-3 bg-gray-800 rotate-45 border-l border-t border-cyan-600/50"></div>

                  <Link
                    to="/dashboard/templates"
                    className="block px-4 py-2 text-sm text-cyan-100 hover:bg-cyan-700/30 transition"
                  >
                    Your Dashboard
                  </Link>
                  <Link
                    to="/feedback"
                    className="block px-4 py-2 text-sm text-cyan-100 hover:bg-cyan-700/30 transition"
                  >
                    Feedback
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-200 hover:bg-red-700/30 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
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
