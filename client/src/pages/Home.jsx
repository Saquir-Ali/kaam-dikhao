// Make sure your CSS with Tailwind directives and custom classes is imported
import "../index.css";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchAllTemplate } from "../Actions/templateActions";
import HeroSection from "../components/Home/HeroSection";
import TemplateSection from "../components/Home/TemplateSection";
import HowItWorks from "../components/Home/HowItWorks";
import Footer from "../components/Common/Footer";
import GlowEffect from "../data/templates/template4/src/components/GlowEffect";
import ParticleBackground from "../data/templates/template4/src/components/Particlebackground";

export default function Home() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  const { data, loading, error } = useSelector((state) => state.template);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white">
      <ParticleBackground />
      <GlowEffect />
      <Navbar />
      {/* --- Hero Section --- */}
      <HeroSection />
      {/* --- Template Card Section --- */}
      <TemplateSection loading={loading} error={error} data={data} />
      {/* --- How It Works Section --- */}
      <HowItWorks />
      {/* --- Footer --- */}
      <Footer />
    </div>
  );
}
