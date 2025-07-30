import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Loader from "./components/Common/Loader/Loader";
import MiniLoader from "./components/Common/MiniLoader";
// import Template16 from "./data/templates/template16/Template16";
import ContactUsFooter from "./pages/ContactUs";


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
const DocumentationPage = lazy(() => import("./pages/Documentation"));

const Legal = lazy(()=>import ("./pages/Legal"))

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Routes with full Loader */}
        <Route path="/" element={<Suspense fallback={<Loader fullScreen={true} />}><Home /></Suspense>} />
        <Route path="/create" element={<Suspense fallback={<Loader fullScreen={true} />}><Create /></Suspense>} />
        <Route path="/preview/:templateId" element={<Suspense fallback={<Loader fullScreen={true} />}><TemplatePreview /></Suspense>} />
        <Route path="/portfolio/:slug" element={<Suspense fallback={<Loader fullScreen={true} />}><TemplateByCustomURI /></Suspense>} />
        <Route path="/templates" element={<Suspense fallback={<Loader fullScreen={true} />}><Templates /></Suspense>} />
        <Route path="/auth/*" element={<Suspense fallback={<Loader fullScreen={true} />}><AuthPage /></Suspense>} />
        <Route path="/dashboard/templates" element={<Suspense fallback={<Loader fullScreen={true} />}><Dashboard /></Suspense>} />

        {/* <Route path="/template16" element={<Suspense fallback={<Loader fullScreen={true} />}><Template16 /></Suspense>} /> */}
        <Route path="/contact-us" element={<Suspense fallback={<Loader fullScreen={true} />}><ContactUsFooter /></Suspense>} />

        {/* Routes with MiniLoader */}
        <Route path="/feedback" element={<Suspense fallback={<MiniLoader />}><FeedbackPage /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<MiniLoader />}><AboutPage /></Suspense>} />
        <Route path="/blog" element={<Suspense fallback={<MiniLoader />}><ComingSoonPage /></Suspense>} />
        <Route path="/docs" element={<Suspense fallback={<MiniLoader />}><DocumentationPage /></Suspense>} />
        <Route path="/*" element={<Suspense fallback={<MiniLoader />}><Legal /></Suspense>} />
        
      </Routes>

      <ToastContainer position="bottom-right" />
    </Router>
  );
}
