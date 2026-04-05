// src/components/HowItWorks.jsx
import React from "react";
import { FileText, Wand2, Smartphone, Terminal, PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: <FileText className="h-6 w-6 text-emerald-400" />,
    title: "Describe Your Vision",
    description: "Write a clear, descriptive prompt of the animation or functional diagram you want to synthesize.",
    tag: "STEP 01"
  },
  {
    icon: <Terminal className="h-6 w-6 text-blue-400" />,
    title: "AI Generation",
    description: "Our engine translates your description into optimized Manim Python scripts in real-time.",
    tag: "STEP 02"
  },
  {
    icon: <PlayCircle className="h-6 w-6 text-purple-400" />,
    title: "Render & Export",
    description: "Preview the rendered output directly in the dashboard and download high-quality MP4 assets.",
    tag: "STEP 03"
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative py-32 bg-[#0a0a0c] overflow-hidden">
      {/* Decorative center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-black font-['Outfit'] tracking-tight mb-6 text-white">
            Simple <span className="text-emerald-400">Workflow</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            From natural language to mathematical precision in three easy steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative group"
            >
              {/* Step Connection Line (Desktop) */}
              {index < 2 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-[1px] bg-gradient-to-r from-emerald-500/20 to-transparent z-0 translate-x-[-20%]" />
              )}

              <div className="flex flex-col items-center text-center">
                <div className="mb-4 text-[10px] font-bold text-emerald-500 tracking-[0.3em] font-mono opacity-60">
                   {step.tag}
                </div>
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/5 transition-all duration-300">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight font-['Outfit'] group-hover:text-emerald-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-[260px]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
