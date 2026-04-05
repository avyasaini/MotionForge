// src/views/CreatePage.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generateAnimation } from "../services/api.js";
import { PromptForm } from "@/components/PromptForm.jsx";
import { RenderVisualizer } from "@/components/RenderVisualizer.jsx";
import { LayoutDashboard, Sparkles, History, Zap, Monitor, Code } from "lucide-react";

const API_BASE_URL = "http://127.0.0.1:8081"; 

const CreatePage = () => {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [media, setMedia] = useState(null); 
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setIsRetrying(false);
    setMedia(null);
    setError(null);

    const retryMessageTimeout = setTimeout(() => {
      setIsRetrying(true);
    }, 12000);

    try {
      const data = await generateAnimation(prompt);
      setMedia({
        ...data,
        fileUrl: `${API_BASE_URL}${data.fileUrl}`,
      });
    } catch (err) {
      setError(err.message || "Generation Failed: Could not create the animation.");
    } finally {
      clearTimeout(retryMessageTimeout);
      setIsLoading(false);
      setIsRetrying(false);
    }
  };

  return (
    <div className="min-h-screen pt-12 pb-20 px-6 sm:px-12 bg-[#0a0a0c] selection:bg-emerald-500/30 font-['Inter']">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Superior Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             className="space-y-4"
           >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                 <Zap className="w-3 h-3 fill-current" />
                 <span>AI Generation Active</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white font-['Outfit'] tracking-tight">Create Animation</h1>
              <p className="text-slate-500 text-sm font-medium max-w-lg leading-relaxed">
                 Harness the Manim engine and Gemini AI to generate high-fidelity mathematical visualizations from natural language.
              </p>
           </motion.div>

           <div className="flex items-center space-x-4">
              <div className="glass-card flex items-center space-x-3 px-6 py-3 border-white/5">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">GPU: NVIDIA GRID</span>
              </div>
              <div className="glass-card flex items-center space-x-3 px-6 py-3 border-white/5">
                 <div className="w-2 h-2 rounded-full bg-blue-500" />
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">v0.19.0_STABLE</span>
              </div>
           </div>
        </header>

        {/* Master Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           
           {/* Left Control Panel */}
           <aside className="lg:col-span-4 space-y-8">
              <div className="glass-card p-1 border-white/5">
                 <PromptForm
                    prompt={prompt}
                    setPrompt={setPrompt}
                    handleGenerate={handleGenerate}
                    isLoading={isLoading}
                 />
              </div>

              {/* Utility Section */}
              <div className="glass-card p-6 border-white/5">
                 <div className="flex items-center space-x-3 mb-6 opacity-30">
                    <Monitor className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">System Internals</span>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-600">
                       <span className="flex items-center">
                          <Code className="w-3 h-3 mr-2" /> CODE OUTPUT
                       </span>
                       <span className="text-emerald-500/50 uppercase">Enabled</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-600">
                       <span className="flex items-center">
                          <History className="w-3 h-3 mr-2" /> AUTO-SAVE
                       </span>
                       <span className="text-emerald-500/50 uppercase">Syncing</span>
                    </div>
                 </div>
              </div>
           </aside>

           {/* Right Preview Panel */}
           <main className="lg:col-span-8 h-full">
              <div className="glass-card p-2 border-white/5 bg-white/[0.01] min-h-[500px]">
                 <RenderVisualizer
                    media={media}
                    isLoading={isLoading}
                    isRetrying={isRetrying}
                    error={error}
                 />
              </div>
           </main>

        </div>
      </div>

      {/* Floating Global Status */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-12 right-12 z-50 glass-card p-5 border-emerald-500/30 bg-[#0a0a0c]/80 backdrop-blur-2xl flex items-center space-x-6 shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="relative">
              <div className="w-12 h-12 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            <div>
              <p className="text-white text-xs font-black uppercase tracking-[0.2em] mb-1">Generating Animation</p>
              <p className="text-slate-500 text-[10px] font-medium leading-none">Initializing Animation Engine...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CreatePage;
