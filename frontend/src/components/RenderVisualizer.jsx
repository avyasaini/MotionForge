// src/components/RenderVisualizer.jsx
import React from "react";
import { Download, Terminal, Video, Cpu, Play, Code, Box } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const RenderVisualizer = ({ media, isLoading, isRetrying, error }) => {
  const handleDownload = () => {
    if (!media || !media.fileUrl) return;
    const link = document.createElement("a");
    link.href = media.fileUrl;
    link.download = `MotionForge_Render_${Date.now()}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full flex flex-col h-full h-max"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <Video className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-['Outfit'] font-bold text-white leading-none">Render Canvas</h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-1">Real-time Visualization</p>
          </div>
        </div>
        
        {media?.fileUrl && (
          <button 
            onClick={handleDownload} 
            className="flex items-center space-x-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-500/10 px-4 py-2 rounded-lg border border-emerald-500/20 active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>EXPORT RESULT</span>
          </button>
        )}
      </div>

      <div className="relative aspect-video glass-card overflow-hidden border-white/5 shadow-2xl flex items-center justify-center bg-[#050507]">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[length:30px_30px] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]" />

        {/* Loading Overlay with Code Mockup */}
        <AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0a0c]/90 backdrop-blur-xl"
            >
               {/* Animated Code Streams */}
               <div className="absolute inset-0 overflow-hidden opacity-10 font-mono text-[10px] text-emerald-400 pointer-events-none p-4">
                  <motion.div 
                    animate={{ y: [0, -100] }} 
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    {"class MathAnimation(Scene):\n    def construct(self):\n        circle = Circle()\n        square = Square()\n        self.play(Create(circle))\n        self.play(Transform(circle, square))\n".repeat(20)}
                  </motion.div>
               </div>

              <div className="relative mb-8">
                <div className="w-24 h-24 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin" />
                <div className="absolute inset-2 border-4 border-blue-500/10 border-b-blue-500 rounded-full animate-spin-slow" />
                <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-emerald-400 animate-pulse" />
              </div>
              
              <div className="text-center space-y-3 z-10 px-6">
                <h3 className="text-2xl font-black text-white font-['Outfit'] tracking-tight">Generating Animation</h3>
                <div className="flex flex-col items-center gap-2">
                   <div className="flex items-center space-x-3 text-emerald-400 text-xs font-bold font-mono tracking-tighter">
                      <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>INITIALIZING MANIM ENGINE</span>
                   </div>
                   <div className="w-48 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "0%" }}
                        transition={{ duration: 12, ease: "easeInOut" }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-blue-500" 
                      />
                   </div>
                </div>
              </div>
              
              {isRetrying && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-xs font-bold text-amber-400/80 bg-amber-400/5 px-4 py-2 rounded-full border border-amber-400/10 uppercase tracking-widest"
                >
                  Correcting vector alignment...
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Output */}
        {!isLoading && media?.fileUrl && (
          <div className="w-full h-full relative group">
            <video
              src={media.fileUrl}
              key={media.fileUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
            {/* Meta tag */}
            <div className="absolute top-6 left-6 pointer-events-none group-hover:translate-x-2 transition-transform">
               <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <Box className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-[10px] font-bold text-slate-300 tracking-[0.1em] uppercase">Render.v0.19</span>
               </div>
            </div>
          </div>
        )}

        {/* Error state */}
        {!isLoading && error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center p-12 max-w-md z-10"
          >
            <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-8 border border-red-500/20 shadow-[0_0_40px_rgba(239,68,68,0.1)]">
              <Terminal className="w-10 h-10 text-red-500" />
            </div>
            <h3 className="text-2xl font-black text-white mb-4 font-['Outfit'] tracking-tight">Generation Aborted</h3>
            <div className="glass-card bg-red-500/5 border-red-500/10 py-3 px-6 rounded-xl mb-8">
               <p className="text-red-300 text-sm font-medium italic">{error}</p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="text-xs font-black text-slate-500 hover:text-white transition-colors underline underline-offset-8 uppercase tracking-[0.2em]"
            >
              Reset Session Control
            </button>
          </motion.div>
        )}

        {/* Placeholder */}
        {!isLoading && !media && !error && (
          <div className="flex flex-col items-center text-center p-16">
            <div className="relative group cursor-pointer mb-10" onClick={() => document.getElementById('prompt')?.focus()}>
              <div className="absolute -inset-4 bg-emerald-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 group-hover:bg-white/10 group-hover:border-emerald-500/30 transition-all duration-500">
                <Play className="w-12 h-12 text-slate-700 group-hover:text-emerald-400 fill-current ml-1" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-slate-400 mb-3 font-['Outfit'] tracking-tight">System Ready</h3>
            <p className="text-slate-600 text-sm max-w-[320px] font-medium leading-relaxed">
              Describe your vision in the command line to initialize the animation rendering pipeline.
            </p>
            <div className="mt-8 flex items-center space-x-6 text-slate-700">
               <div className="flex items-center space-x-2">
                  <Code className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Python</span>
               </div>
               <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Manim</span>
               </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
