// src/views/LandingPage.jsx
import React, { useEffect } from "react";
import { Navbar } from "../components/Navbar.jsx";
import { LandingHeader } from "../components/LandingHeader.jsx";
import { Features } from "../components/Features.jsx";
import { HowItWorks } from "../components/HowItWorks.jsx";
import { Footer } from "../components/Footer.jsx";
import { motion } from "framer-motion";

const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-slate-200 overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Global Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[150px] rounded-full" />
      </div>

      <Navbar />

      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <LandingHeader />
        
        <div className="relative">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <Features />
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <HowItWorks />
        </div>
      </motion.main>

      <Footer />
    </div>
  );
};

export default LandingPage;
