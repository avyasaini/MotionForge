// src/components/PromptForm.jsx
import React, { useEffect, useRef } from "react";
import { Zap, Loader2, Sparkles, Command, History } from "lucide-react";
import { motion } from "framer-motion";

const examplePrompts = [
  "Animated Binary Search Tree",
  "Pythagorean Theorem Visualization",
  "Client-Server Architecture Flow",
  "Fourier Series Animation",
];

export const PromptForm = React.memo(({ prompt, setPrompt, handleGenerate, isLoading }) => {
  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && prompt.trim()) {
      handleGenerate();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="glass-card p-8 border-emerald-500/20 shadow-emerald-500/5 transition-all duration-500 hover:shadow-emerald-500/10">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-['Outfit'] font-bold text-white">AI Engine</h2>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Animation Generator</p>
          </div>
        </div>

        <div className="relative group">
          <textarea
            ref={textareaRef}
            placeholder="Describe the animation you want to create..."
            className="w-full min-h-[160px] glass-input text-lg resize-none pr-12 focus:border-emerald-500/50"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="absolute top-4 right-4 text-slate-600 flex items-center space-x-1">
            <Command className="w-4 h-4" />
            <span className="text-xs font-bold">↵</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center text-xs text-slate-500 font-bold uppercase tracking-tighter mr-2">
              <History className="w-3 h-3 mr-1" /> Quick Samples:
            </div>
            {examplePrompts.map((p) => (
              <button
                key={p}
                onClick={() => setPrompt(p)}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-400 hover:border-emerald-500/30 hover:text-emerald-400 hover:bg-emerald-500/5 transition-all"
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className={`btn-primary h-14 min-w-[180px] flex items-center justify-center space-x-3 ${
              (isLoading || !prompt.trim()) ? "opacity-50 grayscale cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Zap className="w-5 h-5 fill-current" />
                <span>Generate Animation</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
});
