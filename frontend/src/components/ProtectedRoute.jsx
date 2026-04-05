// src/components/ProtectedRoute.jsx
import React, { useState, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAuthed(isAuthenticated());
      setChecking(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  if (checking) {
    return (
      <div className="flex flex-col h-screen w-full items-center justify-center bg-[#0a0a0c] text-white overflow-hidden">
        <div className="relative mb-8">
           <div className="w-16 h-16 border-2 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin" />
           <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-emerald-400 animate-pulse" />
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 animate-pulse">
            Verifying Access...
          </span>
        </motion.div>
      </div>
    );
  }

  if (!authed) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
