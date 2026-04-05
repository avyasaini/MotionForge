// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "py-3 bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/5" 
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-300">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
            MotionForge
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          <a href="/#features" className="text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors">Features</a>
          <a href="/#how-it-works" className="text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors">Process</a>
          
          <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
          
          <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Login
          </Link>
          <Link to="/signup" className="btn-primary py-2 px-5 text-sm">
            Get Started
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-300 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#0a0a0c] border-b border-white/10 p-6 flex flex-col space-y-6 md:hidden"
          >
            <a href="/#features" onClick={() => setIsOpen(false)} className="text-lg text-slate-300">Features</a>
            <a href="/#how-it-works" onClick={() => setIsOpen(false)} className="text-lg text-slate-300">Process</a>
            <Link to="/login" onClick={() => setIsOpen(false)} className="text-lg text-slate-300">Login</Link>
            <Link to="/signup" onClick={() => setIsOpen(false)} className="btn-primary text-center">Get Started</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
