import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Create from "./pages/Create";
import View from "./pages/View";
import TemplatePreview from "./pages/TemplatePreview";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/create" element={<Create />} />
        <Route path="/view/:slug" element={<View />} />
        <Route path="/preview/:templateId" element={<TemplatePreview />} />
      </Routes>
    </Router>
  );
}
