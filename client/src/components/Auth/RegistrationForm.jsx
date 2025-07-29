import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { requestVerificationCode } from "../../../features/authentication/authActions";
import AuthInput from "../Common/AuthInput";
import LoadingSpinner from "../Common/LoadingSpinner";
import VerifyCodeForm from "./VerifyCodeForm";

const RegistrationForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAwaitingVerification } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await dispatch(requestVerificationCode(formData));
      if (requestVerificationCode.rejected.match(result)) {
        throw new Error(result.payload);
      }
      toast.success("Verification code sent to your email.");
    } catch (error) {
      toast.error(error.message || "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="fixed inset-0 z-0">
        {/* Optional: Background Component */}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="backdrop-blur-lg bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform transition-all duration-500 hover:shadow-cyan-500/20">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-white text-center mb-8">
              {isAwaitingVerification ? "Verify Your Email" : "Create Account"}
            </h2>

            {isAwaitingVerification ? (
              <VerifyCodeForm />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <AuthInput
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Username"
                />
                <AuthInput
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                />
                <AuthInput
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                />

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 ${isLoading ? "opacity-80 cursor-not-allowed" : ""
                    }`}
                >
                  {isLoading ? <LoadingSpinner /> : "Sign Up"}
                </button>
              </form>
            )}

            <div className="mt-6 text-center text-sm text-gray-400">
              Already have an account?{" "}
              <a
                href="/auth/login"
                className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors"
              >
                Log In
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
