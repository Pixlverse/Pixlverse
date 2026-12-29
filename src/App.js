import React, { useEffect, useLayoutEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import ScrollToTop from "./components/ScrollToTop";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import PageTransition from "./components/PageTransition";
import PageLoader from "./components/PageLoader";
import { IS_PRERENDER } from "./utils/prerender";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

/**
 * The chrome (navbar, footer, progress bar) lives outside AnimatePresence so it
 * stays put while pages swap — that's also what keeps the navbar's sliding
 * active-link pill continuous from one route to the next.
 */
/* How long the splash holds before it lifts. A deliberate pause, not a
   measurement of anything real. Kept short: the curtain covers the page, so
   every millisecond it stays up is added to Largest Contentful Paint, which
   Google measures. */
const SPLASH_MS = 600;

const AnimatedRoutes = () => {
  const location = useLocation();
  /* Starts down so the first render matches the prerendered HTML, otherwise
     React throws that HTML away and rebuilds the page. It goes up before the
     next paint, but only if index.html is still holding the screen dark: that
     is the first load of a visit, and never the prerenderer. */
  const [loading, setLoading] = useState(false);
  useLayoutEffect(() => {
    if (document.documentElement.classList.contains("boot")) setLoading(true);
  }, []);

  /* First load only. Moving between routes is instant, and putting a curtain
     over every internal navigation made the site feel slower than it is. */
  useEffect(() => {
    if (IS_PRERENDER) return;
    const t = setTimeout(() => setLoading(false), SPLASH_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <PageLoader show={loading} />

      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={location.pathname}>
          {/* inside the transition so the scroll resets once the new page is
              mounted, not while the old one is still fading out */}
          <ScrollToTop />
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            {/* Nothing should ever render an empty shell: an unmatched
                path is a soft-404 to a crawler. Vercel already 301s the
                retired /services/:slug URLs (vercel.json); this catches
                everything else client-side. */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <ScrollProgress />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </Router>
  );
};

export default App;
