import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../index.css";

export default function Navbar() {
  const usernames = ["'mosin'", "'paras'", "'shoaib'", "'saquir'", "'vishal'"];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState("");

  // Update the status message every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      // Cycle through the list of usernames
      setStatus(`${usernames[currentIndex]} created their portfolio...`);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % usernames.length); // Loop through the usernames
    }, 5000); // Change every 5 seconds

    return () => clearInterval(timer); // Cleanup on unmount
  }, [currentIndex]); // Dependency on currentIndex to update the status

  return (
    <nav className="navbar">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="navbar-logo">Kaam Dikhao</h1>

        {/* Real-time Status Bar */}
        <div className="navbar-status-container">
          <div className="navbar-status">
            <span>{status}</span>
          </div>
        </div>

        {/* Navbar Buttons */}
        <div className="navbar-buttons">
          <Link to="/signup">
            <button className="navbar-button">Sign Up</button>
          </Link>
          <Link to="/login">
            <button className="navbar-button-outline">Log In</button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
