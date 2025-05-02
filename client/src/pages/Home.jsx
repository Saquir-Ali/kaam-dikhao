import { useEffect, lazy, Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";

// Lazy-loaded components
const Hero = lazy(() => import("../components/Home/Hero"));
const Showcase = lazy(() => import("../components/Home/Showcase"));
const Testimonials = lazy(() => import("../components/Home/Testimonials"));
const Features = lazy(() => import("../components/Home/Features"));
const FAQ = lazy(() => import("../components/Home/FAQ"));
const CTA = lazy(() => import("../components/Home/CTA"));
const Navbar = lazy(() => import("../components/Common/Navbar"));
const Footer = lazy(() => import("../components/Common/Footer"));
const GlowEffect = lazy(() =>
  import("../data/templates/template4/src/components/GlowEffect")
);

import "../styles/index.css";

export default function Home() {
  const dispatch = useDispatch();
  const { all, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  return (
    <div className="min-h-screen text-white overflow-hidden dark font-inter bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Suspense fallback={<div className="bg-gray-950 h-screen"></div>}>
        <Navbar />
        <div className="relative z-10">
          <Hero />
          <Showcase loading={loading} error={error} data={all} />
          <Features />
          <Testimonials />
          <FAQ />
          <CTA />
          <Footer />
        </div>
        <GlowEffect />
      </Suspense>
    </div>
  );
}
