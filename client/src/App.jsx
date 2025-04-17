import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import TemplateDetails from "./pages/TemplateDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/template/:id" element={<TemplateDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
