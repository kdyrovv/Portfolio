import React, { useState } from "react";
import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactModal from "./components/ContactModal";
import { Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLiveProjectClick = (projectName: string) => {
    setToastMessage(`Booting secure workspace sandbox for "${projectName}"...`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div
      id="wrapper"
      className="bg-[#0C0C0C] text-[#D7E2EA] font-sans antialiased w-full min-h-screen overflow-x-clip relative"
    >
      {/* 1. Hero Section */}
      <HeroSection onContactClick={() => setIsContactOpen(true)} />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection onContactClick={() => setIsContactOpen(true)} />

      {/* 4. Services Section */}
      <ServicesSection />

      {/* 5. Projects Section */}
      <ProjectsSection onLiveProjectClick={handleLiveProjectClick} />

      {/* Integrated footer with humble credit indicators */}
      <footer className="bg-[#0C0C0C] px-6 py-12 border-t border-white/5 text-center relative z-20">
        <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-light select-none">
          &copy; {new Date().getFullYear()} Jack &bull; All Rights Reserved. Crafted with React, Tailwind &amp; Motion.
        </p>
      </footer>

      {/* Contact modal drawer */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {/* Toast Feedback Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#121212] border border-white/10 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 max-w-sm"
          >
            <div className="p-1 inline-flex items-center justify-center rounded-full bg-[#B600A8]/20 text-white shrink-0 border border-[#B600A8]/40">
              <Info className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-white">Live Project Bridge</p>
              <p className="text-xs text-[#D7E2EA]/75 mt-0.5 font-light">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
