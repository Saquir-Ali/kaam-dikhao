import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Loader from "./components/Common/Loader/Loader";
// import AboutPage from "./pages/AboutPage";

// Lazy load components
const Home = lazy(() => import("./pages/Home"));
const Create = lazy(() => import("./pages/Create"));
const TemplatePreview = lazy(() => import("./pages/TemplatePreview"));
const Templates = lazy(() => import("./pages/Templates"));
const TemplateByCustomURI = lazy(() => import("./pages/TemplateByCustomURI"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const FeedbackPage = lazy(() => import("./pages/FeedbackPage"));
const ComingSoonPage = lazy(() => import("./pages/ComingSoonPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));

export default function App() {
  return (
    <Router>
      <Suspense fallback={<Loader fullScreen={true} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/portfolio/:slug" element={<TemplateByCustomURI />} />
          <Route path="/preview/:templateId" element={<TemplatePreview />} />
          <Route path="/templates" element={<Templates />} />
          {/* All auth-related forms handled here */}
          <Route path="/auth/*" element={<AuthPage />} />
          <Route path="/dashboard/templates" element={<Dashboard />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/blog" element={<ComingSoonPage />} />
          <Route path="/docs" element={<ComingSoonPage />} />
          <Route path="/privacy" element={<ComingSoonPage />} />
          <Route path="/terms" element={<ComingSoonPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
        <ToastContainer position="bottom-right" />
      </Suspense>
    </Router>
  );
}
