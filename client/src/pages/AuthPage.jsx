// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { toast } from "react-toastify";
// import {
//   loginUser,
//   registerUser,
// } from "../../features/authentication/authActions";
// import ParticleBackground from "../data/templates/template4/src/components/Particlebackground";
// import GlowEffect from "../data/templates/template4/src/components/GlowEffect";

// const AuthForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const isSignup = location.pathname === "/signup";

//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const action = isSignup ? registerUser : loginUser;
//     const resultAction = await dispatch(action(formData));
//     if (action.rejected.match(resultAction)) {
//       toast.error(resultAction.payload);
//     } else {
//       toast.success(
//         isSignup ? "Registration successful!" : "Login successful!"
//       );
//       navigate(isSignup ? "/login" : "/");
//     }
//   };

//   return (
//     <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
//       {/* Background Elements */}
//       <div className="fixed inset-0 z-0">
//         <ParticleBackground />
//         <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-purple-900/80 to-blue-900/80"></div>
//       </div>

//       {/* Glow Effect */}
//       <GlowEffect />

//       {/* Main Form */}
//       <div className="relative z-10 w-full max-w-md">
//         <div className="backdrop-blur-xl bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/20 transform transition-all duration-500 hover:shadow-purple-500/20">
//           <div className="p-8">
//             <h2 className="text-4xl font-bold text-white text-center mb-8 relative">
//               {isSignup ? "Create Account" : "Welcome Back"}
//               <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></span>
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               {isSignup && (
//                 <div className="relative group">
//                   <input
//                     type="text"
//                     name="username"
//                     value={formData.username}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-5 py-3 bg-white/5 border-b-2 border-white/30 text-white placeholder-transparent peer focus:outline-none focus:border-cyan-400 transition-colors"
//                   />
//                   <label className="absolute left-0 -top-3.5 text-white/80 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3.5 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-sm ">
//                     Username
//                   </label>
//                 </div>
//               )}

//               <div className="relative group">
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-5 py-3 bg-white/5 border-b-2 border-white/30 text-white placeholder-transparent peer focus:outline-none focus:border-cyan-400 transition-colors autofill:bg-transparent"
//                 />
//                 <label className="absolute left-0 -top-3.5 text-white/80 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-sm">
//                   Email
//                 </label>
//               </div>

//               <div className="relative group mt-8">
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-5 py-3 bg-white/5 border-b-2 border-white/30 text-white placeholder-transparent peer focus:outline-none focus:border-cyan-400 transition-colors autofill:bg-transparent"
//                 />
//                 <label className="absolute left-0 -top-3.5 text-white/80 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-white/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-white/80 peer-focus:text-sm">
//                   Password
//                 </label>
//               </div>

//               {!isSignup && (
//                 <div className="flex items-center justify-between text-white/70 text-sm">
//                   <label className="flex items-center space-x-2 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="w-4 h-4 accent-cyan-400"
//                     />
//                     <span>Remember me</span>
//                   </label>
//                   <a href="#" className="hover:text-cyan-300 transition-colors">
//                     Forgot password?
//                   </a>
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 className="w-full py-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/30 transform hover:-translate-y-1 active:translate-y-0"
//               >
//                 {isSignup ? "Sign Up" : "Log In"}
//               </button>
//             </form>

//             <div className="mt-6 text-center text-white/70">
//               {isSignup
//                 ? "Already have an account? "
//                 : "Don't have an account? "}
//               <a
//                 href={isSignup ? "/login" : "/signup"}
//                 className="text-cyan-300 font-medium hover:underline hover:text-cyan-200 transition-colors"
//               >
//                 {isSignup ? "Log In" : "Sign Up"}
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { toast } from "react-toastify";
// import {
//   loginUser,
//   registerUser,
// } from "../../features/authentication/authActions";
// import ParticleBackground from "../data/templates/template4/src/components/Particlebackground";

// const AuthForm = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const isSignup = location.pathname === "/signup";
//   const [isLoading, setIsLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     try {
//       const action = isSignup ? registerUser : loginUser;
//       const resultAction = await dispatch(action(formData));

//       if (action.rejected.match(resultAction)) {
//         throw new Error(resultAction.payload);
//       }

//       toast.success(
//         isSignup ? "Registration successful!" : "Login successful!"
//       );
//       navigate(isSignup ? "/login" : "/");
//     } catch (error) {
//       toast.error(error.message || "An error occurred");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
//       {/* Background Elements */}
//       <div className="fixed inset-0 z-0">
//         <ParticleBackground />
//         <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/80 to-gray-900/80"></div>
//       </div>

//       {/* Main Form */}
//       <div className="relative z-10 w-full max-w-md">
//         <div className="backdrop-blur-lg bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform transition-all duration-500 hover:shadow-cyan-500/20">
//           <div className="p-8">
//             <h2 className="text-3xl font-bold text-white text-center mb-8">
//               {isSignup ? "Create Account" : "Welcome Back"}
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-5">
//               {isSignup && (
//                 <div className="relative">
//                   <input
//                     type="text"
//                     name="username"
//                     value={formData.username}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
//                     placeholder="Username"
//                   />
//                 </div>
//               )}

//               <div className="relative">
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
//                   placeholder="Email"
//                 />
//               </div>

//               <div className="relative">
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
//                   placeholder="Password"
//                 />
//               </div>

//               {!isSignup && (
//                 <div className="flex items-center justify-between">
//                   <label className="flex items-center space-x-2 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="w-4 h-4 text-cyan-500 bg-gray-700 border-gray-600 rounded focus:ring-cyan-500 focus:ring-offset-gray-800"
//                     />
//                     <span className="text-sm text-gray-300">Remember me</span>
//                   </label>
//                   <a
//                     href="#"
//                     className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
//                   >
//                     Forgot password?
//                   </a>
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className={`w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 ${
//                   isLoading ? "opacity-80 cursor-not-allowed" : ""
//                 }`}
//               >
//                 {isLoading ? (
//                   <span className="flex items-center justify-center">
//                     <svg
//                       className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       ></path>
//                     </svg>
//                     Processing...
//                   </span>
//                 ) : isSignup ? (
//                   "Sign Up"
//                 ) : (
//                   "Log In"
//                 )}
//               </button>
//             </form>

//             <div className="mt-6 text-center text-sm text-gray-400">
//               {isSignup
//                 ? "Already have an account? "
//                 : "Don't have an account? "}
//               <a
//                 href={isSignup ? "/login" : "/signup"}
//                 className="text-cyan-400 font-medium hover:text-cyan-300 transition-colors"
//               >
//                 {isSignup ? "Log In" : "Sign Up"}
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuthForm;

import React, { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

// Lazy-load all auth components
const RegistrationForm = lazy(() =>
  import("../components/Auth/RegistrationForm")
);
const ForgotPasswordForm = lazy(() =>
  import("../components/Auth/ForgotPasswordForm")
);
const ResetPasswordForm = lazy(() =>
  import("../components/Auth/ResetPasswordForm")
);
const LoginForm = lazy(() => import("../components/Auth/LoginForm"));
const ParticleBackground = lazy(() =>
  import("../data/templates/template4/src/components/ParticleBackground")
);

const AuthPage = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <Suspense
          fallback={
            <div className="text-white text-center">Loading background...</div>
          }
        >
          <ParticleBackground />
        </Suspense>
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/80 to-gray-900/80"></div>
      </div>

      {/* Auth Form */}
      <div className="relative z-10 w-full max-w-md">
        <Suspense
          fallback={
            <div className="flex justify-center items-center text-white">
              <svg
                className="animate-spin h-5 w-5 mr-3 text-cyan-400"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.3 0 0 5.3 0 12h4z"
                />
              </svg>
              Loading...
            </div>
          }
        >
          <Routes location={location}>
            <Route path="login" element={<LoginForm />} />
            <Route path="signup" element={<RegistrationForm />} />
            <Route path="forgot-password" element={<ForgotPasswordForm />} />
            <Route
              path="reset-password/:token"
              element={<ResetPasswordForm />}
            />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
};

export default AuthPage;
