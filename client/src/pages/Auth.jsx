import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  loginUser,
  registerUser,
} from "../../features/authentication/authActions";
import ParticleBackground from "../data/templates/template4/src/components/Particlebackground";
import GlowEffect from "../data/templates/template4/src/components/GlowEffect";

const AuthForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isSignup = location.pathname === "/signup";

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const action = isSignup ? registerUser : loginUser;
    const resultAction = await dispatch(action(formData));
    if (action.rejected.match(resultAction)) {
      toast.error(resultAction.payload);
    } else {
      toast.success(
        isSignup ? "Registration successful!" : "Login successful!"
      );
      navigate(isSignup ? "/login" : "/");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0">
        <ParticleBackground />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-purple-900/80 to-blue-900/80"></div>
      </div>

      {/* Glow Effect */}
      <GlowEffect />

      {/* Main Form */}
      <div className="relative z-10 w-full max-w-md">
        <div className="backdrop-blur-xl bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/20 transform transition-all duration-500 hover:shadow-purple-500/20">
          <div className="p-8">
            <h2 className="text-4xl font-bold text-white text-center mb-8 relative">
              {isSignup ? "Create Account" : "Welcome Back"}
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {isSignup && (
                <div className="relative group">
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-white/5 border-b-2 border-white/30 text-white placeholder-transparent peer focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  <label className="absolute left-0 -top-3.5 text-white/80 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3.5 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-sm ">
                    Username
                  </label>
                </div>
              )}

              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-3 bg-white/5 border-b-2 border-white/30 text-white placeholder-transparent peer focus:outline-none focus:border-cyan-400 transition-colors autofill:bg-transparent"
                />
                <label className="absolute left-0 -top-3.5 text-white/80 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-sm">
                  Email
                </label>
              </div>

              <div className="relative group mt-8">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-3 bg-white/5 border-b-2 border-white/30 text-white placeholder-transparent peer focus:outline-none focus:border-cyan-400 transition-colors autofill:bg-transparent"
                />
                <label className="absolute left-0 -top-3.5 text-white/80 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-sm">
                  Password
                </label>
              </div>

              {!isSignup && (
                <div className="flex items-center justify-between text-white/70 text-sm">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-cyan-400"
                    />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="hover:text-cyan-300 transition-colors">
                    Forgot password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/30 transform hover:-translate-y-1 active:translate-y-0"
              >
                {isSignup ? "Sign Up" : "Log In"}
              </button>
            </form>

            <div className="mt-6 text-center text-white/70">
              {isSignup
                ? "Already have an account? "
                : "Don't have an account? "}
              <a
                href={isSignup ? "/login" : "/signup"}
                className="text-cyan-300 font-medium hover:underline hover:text-cyan-200 transition-colors"
              >
                {isSignup ? "Log In" : "Sign Up"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
