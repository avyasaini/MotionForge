// src/components/Features.jsx
import React from "react";
import { Sigma, Code, Share2, Palette, Cpu, Sparkles, Globe, Layers } from "lucide-react";
import { motion } from "framer-motion";

const featureList = [
  {
    icon: Sigma,
    title: "Math Visualization",
    description: "From algebra to calculus, bring complex formulas and geometric proofs to life with fluid animation.",
    color: "emerald"
  },
  {
    icon: Code,
    title: "Algorithm Flow",
    description: "Visualize sorting, searching, and data structures to make abstract CS concepts tangible.",
    color: "blue"
  },
  {
    icon: Cpu,
    title: "GPU Rendering",
    description: "Harness the power of local Manim engine combined with cloud AI for lightning-fast exports.",
    color: "purple"
  },
  {
    icon: Palette,
    title: "High Fidelity",
    description: "Cinema-quality vectors and anti-aliased motion paths for a professional high-end look.",
    color: "rose"
  },
];

export const Features = () => {
  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden">
      <div className="container mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6 font-['Outfit'] tracking-tight">
            Designed for <span className="heading-gradient text-emerald-400">Precision</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            MotionForge is built to bridge the gap between description and high-fidelity mathematical visualization.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureList.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="glass-card h-full p-8 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-emerald-500/30 group-hover:shadow-[0_20px_40px_rgba(16,185,129,0.1)]">
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-colors`}>
                    <Icon className="h-6 w-6 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 font-['Outfit']">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Decorative corner accent */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Sparkles className="w-4 h-4 text-emerald-500/40" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
