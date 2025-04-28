// Make sure your CSS with Tailwind directives and custom classes is imported
import "../index.css";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchAllTemplate } from "../../features/template/templateActions";
import HeroSection from "../components/Home/HeroSection";
import TemplateSection from "../components/Home/TemplateSection";
import HowItWorks from "../components/Home/HowItWorks";
import Footer from "../components/Common/Footer";

export default function Home() {

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch])

  // const { data, loading, error } = useSelector((state) => state.template);
  const { all , loading , error } = useSelector((state) => state.template);


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white">
      <Navbar />
      {/* --- Hero Section --- */}
      <HeroSection />
      {/* --- Template Card Section --- */}
      <TemplateSection loading={loading} error={error} data={all} />
      {/* --- How It Works Section --- */}
      <HowItWorks />
      {/* --- Footer --- */}
      <Footer/>
    </div>
  );
}
