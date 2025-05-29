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
