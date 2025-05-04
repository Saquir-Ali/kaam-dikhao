import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import ParticleBackground from "../../../src/data/templates/template4/src/components/ParticleBackground";
import { forgotPassword } from "../../../features/authentication/authActions";

const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const resultAction = await dispatch(forgotPassword({ email }));
      if (forgotPassword.rejected.match(resultAction)) {
        throw new Error(resultAction.payload);
      }

      toast.success("Password reset link sent to your email.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">

      {/* Form Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="backdrop-blur-lg bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform transition-all duration-500 hover:shadow-cyan-500/20">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-white text-center mb-6">
              Forgot Password
            </h2>
            <p className="text-gray-300 text-center mb-6 text-sm">
              Enter your email and we’ll send you a link to reset your password.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="Email"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 ${
                  isLoading ? "opacity-80 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-400">
              Remembered your password?{" "}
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

export default ForgotPasswordForm;
