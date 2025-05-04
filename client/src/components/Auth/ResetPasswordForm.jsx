// src/components/ResetPasswordForm.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { resetPassword } from "../../../features/authentication/authActions";
import AuthInput from "../Common/AuthInput";
import LoadingSpinner from "../Common/LoadingSpinner";

const ResetPasswordForm = () => {
  const { token } = useParams(); // Getting token from URL
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const resultAction = await dispatch(resetPassword({ token, password }));

      if (resetPassword.rejected.match(resultAction)) {
        throw new Error(resultAction.payload);
      }

      toast.success("Password successfully reset.");
      navigate("/login");
    } catch (error) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing reset token");
      navigate("/login");
    }
  }, [token, navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="fixed inset-0 z-0">
        {/* Background Component */}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="backdrop-blur-lg bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform transition-all duration-500 hover:shadow-cyan-500/20">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-white text-center mb-8">
              Reset Password
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <AuthInput
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password"
              />

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 ${
                  isLoading ? "opacity-80 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? <LoadingSpinner /> : "Reset Password"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-400">
              <a
                href="/login"
                className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors"
              >
                Back to Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
