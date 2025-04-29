import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";

// Layout & Sections
import Navbar from "../components/Common/Navbar";
import HeroSection from "../components/Home/HeroSection";
import TemplateSection from "../components/Home/TemplateSection";
import HowItWorks from "../components/Home/HowItWorks";
import Footer from "../components/Common/Footer";
import GlowEffect from "../data/templates/template4/src/components/GlowEffect";
import ParticleBackground from "../data/templates/template4/src/components/Particlebackground";

import "../index.css"; // Tailwind & custom styles

export default function Home() {
  const dispatch = useDispatch();
  const { all, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-slate-50 to-white">
      <ParticleBackground />
      <GlowEffect />
      <Navbar />
      <HeroSection />
      <TemplateSection loading={loading} error={error} data={all} />
      <HowItWorks />
      <Footer />
    </div>
  );
}
