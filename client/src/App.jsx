import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Create from "./pages/Create";
import View from "./pages/TemplateByCustomURI";
import TemplatePreview from "./pages/TemplatePreview";
import { ToastContainer } from "react-toastify";
import AuthForm from "./pages/Auth";
import Template2 from "./data/templates/template2/Template2";
import Template3 from "./data/templates/template3/Template3";
import Template4 from "./data/templates/template4/Template4";
import TemplateByCustomURI from "./pages/TemplateByCustomURI";
import Templates from "./pages/Templates";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/portfolio/:slug" element={<TemplateByCustomURI />} />
        <Route path="/preview/:templateId" element={<TemplatePreview />} />
        <Route path="/login" element={<AuthForm />} />
        <Route path="/signup" element={<AuthForm />} />
        <Route path="/template2" element={<Template2 />} />
        <Route path="/template3" element={<Template3 />} />
        <Route path="/template4" element={<Template4 />} />
        <Route path="/templates" element={<Templates />} />
      </Routes>
      <ToastContainer position="bottom-right" />
    </Router>
  );
}
