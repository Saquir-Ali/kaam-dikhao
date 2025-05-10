import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import PurchasedTemplatesDashboard from "./pages/PurchasedTemplatesDashboards";

// Lazy load components
const Home = lazy(() => import("./pages/Home"));
const Create = lazy(() => import("./pages/Create"));
const TemplatePreview = lazy(() => import("./pages/TemplatePreview"));
const Templates = lazy(() => import("./pages/Templates"));
const TemplateByCustomURI = lazy(() => import("./pages/TemplateByCustomURI"));
const AuthPage = lazy(() => import("./pages/AuthPage"));

export default function App() {
  return (
    <Router>
      <Suspense
        fallback={
          <div className="text-white text-center mt-10">Loading...</div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/portfolio/:slug" element={<TemplateByCustomURI />} />
          <Route path="/preview/:templateId" element={<TemplatePreview />} />
          <Route path="/templates" element={<Templates />} />
          {/* All auth-related forms handled here */}
          <Route path="/auth/*" element={<AuthPage />} />
          <Route path="/dashboard/templates" element={<PurchasedTemplatesDashboard />} />
        </Routes>
        <ToastContainer position="bottom-right" />
      </Suspense>
    </Router>
  );
}
