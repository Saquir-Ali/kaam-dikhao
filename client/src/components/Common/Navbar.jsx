import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkLogin,
  logoutUser,
} from "../../../features/authentication/authActions";
import "../../styles/index.css";
export default function Navbar() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const usernames = ["mosin", "paras", "shoaib", "saquir", "vishal"];
  const [statusIndex, setStatusIndex] = useState(0);

  const statusMessage = `${usernames[statusIndex]} created their portfolio...`;

  // Check login status on initial mount
  useEffect(() => {
    dispatch(checkLogin());
  }, [dispatch]);

  // Rotate status message every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prevIndex) => (prevIndex + 1) % usernames.length);
    }, 3000);

    return () => clearInterval(interval); // Clean up on unmount
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    //Logout reducer ki jarurat nai hai baad mai dekh te hai isko
    logout;
  };

  return (
    <nav className="navbar">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="navbar-logo">Kaam Dikhao</h1>

        {/* Status Message */}
        <div className="navbar-status-container">
          <div className="navbar-status">
            <span>{statusMessage}</span>
          </div>
        </div>

        {/* Authentication Buttons */}
        <div className="navbar-buttons">
          {user ? (
            <button className="navbar-button-outline" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              {/* <Link to="/signup">
                <button className="navbar-button">Sign Up</button>
              </Link> */}
              <Link to="/login">
                <button className="navbar-button-outline">Log In</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
