import { useEffect, lazy, Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTemplate } from "../../features/template/templateActions";

// Lazy-loaded components
const Hero = lazy(() => import("../components/Home/Hero/Hero.jsx"));
const Showcase = lazy(() => import("../components/Home/Showcase/Showcase.jsx"));
const Testimonials = lazy(() =>
  import("../components/Home/Testimonials/Testimonials.jsx")
);
const Features = lazy(() => import("../components/Home/Features/Features.jsx"));
const FAQ = lazy(() => import("../components/Home/FAQ/FAQ.jsx"));
const CTA = lazy(() => import("../components/Home/CTA/CTA.jsx"));
const Navbar = lazy(() => import("../components/Common/Navbar/Navbar.jsx"));
const Footer = lazy(() => import("../components/Common/Footer/Footer.jsx"));
const GlowEffect = lazy(() =>
  import("../data/templates/template4/src/components/GlowEffect")
);

import "../styles/index.css";
import Loader from "../components/Common/Loader/Loader";

export default function Home() {
  const dispatch = useDispatch();
  const { all, loading, error } = useSelector((state) => state.template);

  useEffect(() => {
    dispatch(fetchAllTemplate());
  }, [dispatch]);

  return (
    <div className="flex flex-col min-h-screen text-white overflow-x-hidden font-inter bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center bg-gray-950">
            <div className="animate-pulse">
              <Loader />
            </div>
          </div>
        }
      >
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
      </Suspense>
    </div>
  );
}
