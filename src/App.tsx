import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";
import Reveal from "./components/Reveal";
import Preloader from "./components/Preloader";
import SmoothScroll from "./components/SmoothScroll";
import { Routes, Route, useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Training from "./pages/Training";
import Contact from "./pages/Contact";

export default function App() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <div className="relative">
        <Preloader />
        <ScrollToTop />
        <Navbar />
        
        <AnimatePresence mode="wait">
          {!isLoading && (
            <motion.main 
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              className="overflow-x-hidden min-h-screen"
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/training" element={<Training />} />
                <Route path="/contact" element={<Contact />} />
                {/* Fallback */}
                <Route path="*" element={<Home />} />
              </Routes>
            </motion.main>
          )}
        </AnimatePresence>

        {!isLoading && (
          <>
            <Reveal>
              <Footer
                onShowPrivacy={() => setShowPrivacy(true)}
                onShowTerms={() => setShowTerms(true)}
              />
            </Reveal>
            <WhatsAppButton />

            <PrivacyPolicy isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
            <TermsOfService isOpen={showTerms} onClose={() => setShowTerms(false)} />

            {/* Floating Back to Top Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
            </motion.button>
          </>
        )}
      </div>
    </SmoothScroll>
  );
}
