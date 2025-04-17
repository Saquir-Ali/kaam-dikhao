import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Templates from "../pages/Templates";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/templates" element={<Templates />} />
    </Routes>
  );
};

export default AppRoutes;
