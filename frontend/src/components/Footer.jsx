// src/components/Footer.jsx
import React from "react";
import { Github, Twitter, Linkedin, Sparkles, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-[#0a0a0c] border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-6 group cursor-pointer">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white tracking-tight font-['Outfit']">
                MotionForge
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Empowering educators and creators with AI-driven mathematical visualization. Synthesize complex animations with natural language.
            </p>
            <div className="flex space-x-4">
               {[Github, Twitter, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all">
                    <Icon className="w-5 h-5" />
                 </a>
               ))}
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-6 font-['Outfit']">Platform</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/signup" className="text-slate-500 hover:text-emerald-400 transition-colors">Generate Library</Link></li>
              <li><a href="#features" className="text-slate-500 hover:text-emerald-400 transition-colors">Feature Grid</a></li>
              <li><a href="#how-it-works" className="text-slate-500 hover:text-emerald-400 transition-colors">System Workflow</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-6 font-['Outfit']">Developer</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">API Reference</a></li>
              <li><a href="#" className="text-slate-500 hover:text-emerald-400 transition-colors">Manim Core</a></li>
            </ul>
          </div>

          {/* Newsletter / Status */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
             <h3 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-4 font-['Outfit']">System Status</h3>
             <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>All Systems Operational</span>
             </div>
             <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Latency: 42ms</p>
          </div>
        </div>

        {/* Global Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent my-12" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-center items-center text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>&copy; {new Date().getFullYear()} MotionForge Systems. All rights reserved.</p>
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
};
