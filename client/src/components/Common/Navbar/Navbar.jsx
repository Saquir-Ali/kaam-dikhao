import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkLogin,
  logoutUser,
} from "../../../../features/authentication/authActions";
import "../../../styles/index.css";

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

  const handleLogout = () => {
    dispatch(logoutUser());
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
        {/* Logo */}
        <Link to="/" className="navbar-logo" aria-label="Kaam Dikhao Home">
          Kaam Dikhao
        </Link>

        {/* Status Message */}
        <div className="navbar-status-container hidden md:block">
          <div className="navbar-status">{statusMessage}</div>
        </div>

        {/* Auth Buttons */}
        <div className="navbar-buttons">
          {user ? (
            <>
              <span className="hidden md:inline text-cyan-300 text-sm mr-2">
                Hello, <strong>{user?.username || "User"}</strong>
              </span>
              <button
                className="navbar-button-outline"
                onClick={handleLogout}
                aria-label="Log out"
              >
                Logout
              </button>
            </>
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
