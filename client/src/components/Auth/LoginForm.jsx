// src/components/LoginForm.jsx
import React, { useState } from "react";
import { loginUser } from "../../../features/authentication/authActions";
import { useDispatch } from "react-redux"
import { toast } from "react-toastify";
import AuthInput from "../Common/AuthInput";
import LoadingSpinner from "../Common/LoadingSpinner";
import { useNavigate } from "react-router-dom";


const LoginForm = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const resultAction = await dispatch(loginUser(formData));

      if (loginUser.rejected.match(resultAction)) {
        throw new Error(resultAction.payload);
      }

      toast.success("Login successful!");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="backdrop-blur-lg bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform transition-all duration-500 hover:shadow-cyan-500/20 p-8">
      <h2 className="text-3xl font-bold text-white text-center mb-8">Welcome Back</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthInput
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />

        <AuthInput
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          required
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-cyan-500 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500 focus:ring-offset-gray-800"
            />
            <span className="text-sm text-gray-300">Remember me</span>
          </label>
          <a
            href="/auth/forgot-password"
            className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 ${isLoading ? "opacity-80 cursor-not-allowed" : ""}`}
        >
          {isLoading ? <LoadingSpinner /> : "Log In"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-gray-400">
        Don't have an account?{" "}
        <a
          href="/auth/signup"
          className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors"
        >
          Sign Up
        </a>
      </div>
    </div>
  );
};

export default LoginForm;
