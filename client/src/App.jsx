import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import PurchasedTemplatesDashboard from "./pages/PurchasedTemplatesDashboards";
import Template5 from "./data/templates/template5/Template5";
import Template6 from "./data/templates/template6/Template6";
import Template7 from "./data/templates/template7/Template7";
import Template3 from "./data/templates/template3/Template3";
import Template4 from "./data/templates/template4/Template4";
import Template9 from "./data/templates/template9/Template9";
import Template8 from "./data/templates/template8/Template8";
import Template10 from "./data/templates/template10/Template10";
import Template11 from "./data/templates/template11/Template11";
import Template12 from "./data/templates/template12/Template12";
import Template13 from "./data/templates/template13/Template13";
import Template14 from "./data/templates/template14/Template14";
import Template15 from "./data/templates/template15/Template15";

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
          <Route
            path="/dashboard/templates"
            element={<PurchasedTemplatesDashboard />}
          />
          <Route path="/template5" element={<Template5 />} />
          <Route path="/template6" element={<Template6 />} />
          <Route path="/template7" element={<Template7 />} />
          <Route path="/template3" element={<Template3 />} />
          <Route path="/template4" element={<Template4 />} />
          <Route path="/template8" element={<Template8 />} />
          <Route path="/template9" element={<Template9 />} />
          <Route path="/template10" element={<Template10 />} />
          <Route path="/template11" element={<Template11 />} />
          <Route path="/template12" element={<Template12 />} />
          <Route path="/template13" element={<Template13 />} />
          <Route path="/template14" element={<Template14 />} />
          <Route path="/template15" element={<Template15 />} />
        </Routes>
        <ToastContainer position="bottom-right" />
      </Suspense>
    </Router>
  );
}
