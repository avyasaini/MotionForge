// src/views/SignupPage.jsx
import React from "react";
import { AuthForm } from "../components/AuthForm.jsx";
import { Link } from "react-router-dom";
import { Sparkles, ChevronLeft } from "lucide-react";

const SignupPage = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0c] selection:bg-emerald-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[150px] rounded-full" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/5 blur-[150px] rounded-full" />
      </div>

      {/* Hero-style Background Header */}
      <div className="absolute top-8 left-8 z-20">
        <Link to="/" className="flex items-center space-x-2 text-slate-500 hover:text-white transition-colors text-sm font-bold group">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase tracking-widest font-['Outfit']">Back to Portal</span>
        </Link>
      </div>

      {/* Main Form Area */}
      <div className="relative z-10 px-4">
        <AuthForm isLogin={false} />
      </div>

      {/* Brand Footer */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 opacity-20 hidden md:block">
         <div className="flex items-center space-x-2 whitespace-nowrap">
            <Sparkles className="text-white w-4 h-4" />
            <span className="text-xs font-bold text-white uppercase tracking-[0.3em] font-['Outfit']">MotionForge Environment | Secure Access</span>
         </div>
      </div>
    </div>
  );
};

export default SignupPage;
