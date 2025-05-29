import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";

import Hero from "../components/Home/Hero/Hero.jsx";
import Showcase from "../components/Home/Showcase/Showcase.jsx";
import Testimonials from "../components/Home/Testimonials/Testimonials.jsx";
import Features from "../components/Home/Features/Features.jsx";
import FAQ from "../components/Home/FAQ/FAQ.jsx";
import CTA from "../components/Home/CTA/CTA.jsx";
import Navbar from "../components/Common/Navbar/Navbar.jsx";
import Footer from "../components/Common/Footer/Footer.jsx";
import GlowEffect from "../data/templates/template4/src/components/GlowEffect";

export default function Home() {
  const dispatch = useDispatch();
  const { all, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  return (
    <div className="flex flex-col min-h-screen text-white overflow-x-hidden font-inter bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <div className="flex-1">
          <Hero />
        </div>

        <div className="relative z-10">
          <Showcase loading={loading} error={error} data={all} />
          <Features />
          <Testimonials />
          <FAQ />
          <CTA />
        </div>
      </main>

      <Footer />
      <GlowEffect className="fixed inset-0 -z-10 pointer-events-none" />
    </div>
  );
}
