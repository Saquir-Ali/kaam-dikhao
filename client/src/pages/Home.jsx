import { useEffect, lazy, Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";

// Lazy-loaded components
const HeroSection = lazy(() => import("../components/Home/HeroSection"));
const TemplateSection = lazy(() =>
  import("../components/Home/TemplateSection")
);
const HowItWorks = lazy(() => import("../components/Home/HowItWorks"));
const Navbar = lazy(() => import("../components/Common/Navbar"));
const Footer = lazy(() => import("../components/Common/Footer"));
const ParticleBackground = lazy(() =>
  import("../data/templates/template4/src/components/Particlebackground")
);
const GlowEffect = lazy(() =>
  import("../data/templates/template4/src/components/GlowEffect")
);

// import "../index.css";

export default function Home() {
  const dispatch = useDispatch();
  const { all, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950 to-blue-950 text-white overflow-hidden dark">
      <Suspense fallback={<div className="bg-gray-950 h-screen"></div>}>
        <ParticleBackground />
        <GlowEffect />
        <Navbar />
        <div className="relative z-10">
          <HeroSection />
          <TemplateSection loading={loading} error={error} data={all} />
          <HowItWorks />
          <Footer />
        </div>
      </Suspense>
    </div>
  );
}
