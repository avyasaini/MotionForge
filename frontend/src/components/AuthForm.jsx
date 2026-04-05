// src/components/AuthForm.jsx
import React, { useState } from "react";
import { signupUser, loginUser } from "@/services/api";
import { Loader2, Mail, Lock, User, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export const AuthForm = ({ isLogin = true }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isLogin) {
        const result = await loginUser(email, password);
        setSuccess("Access Granted. Synchronizing...");
        localStorage.setItem("token", result.access_token);
        setTimeout(() => {
          window.location.href = "/app/create";
        }, 1200);
      } else {
        const userData = { name, email, password };
        const result = await signupUser(userData);
        setSuccess(`Welcome, ${result.name}! You can now access your Hub.`);
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0a0a0c] relative overflow-hidden px-4 font-['Inter']">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-10 relative overflow-hidden">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 mb-6">
              <ShieldCheck className="text-emerald-400 w-8 h-8" />
            </div>
            <h2 className="text-3xl font-['Outfit'] font-bold text-white mb-2 tracking-tight">
              {isLogin ? "Welcome Back" : "Start Your Journey"}
            </h2>
            <p className="text-slate-400 text-sm">
              {isLogin 
                ? "Enter your details to access your workspace." 
                : "Join MotionForge and start animating your ideas."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    className="glass-input w-full pl-12"
                    placeholder="Enter your name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  className="glass-input w-full pl-12"
                  placeholder="name@company.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-widest ml-1">Security Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="password"
                  className="glass-input w-full pl-12"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Status Messages */}
            {error && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                {success}
              </motion.div>
            )}

            <button type="submit" className="btn-primary w-full h-12 flex items-center justify-center space-x-2" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>{isLogin ? "Authenticate" : "Create Account"}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <span className="text-slate-500 text-sm">
                {isLogin ? "Don't have an account?" : "Already a member?"}{" "}
              </span>
              <a
                href={isLogin ? "/signup" : "/login"}
                className="text-emerald-400 hover:text-emerald-300 text-sm font-bold transition-colors underline-offset-4 hover:underline"
              >
                {isLogin ? "Join Now" : "Sign In"}
              </a>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
