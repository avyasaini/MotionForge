// src/views/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { getMyAnimations } from '@/services/api';
import { Link } from 'react-router-dom';
import { Loader2, PlusCircle, Video, Image as ImageIcon, AlertCircle, Trash2, ExternalLink, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Backend port handled in api service
const BACKEND_URL = "http://127.0.0.1:8081";

const DashboardPage = () => {
  const [animations, setAnimations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnimations = async () => {
      try {
        const data = await getMyAnimations();
        setAnimations(data);
      } catch (err) {
        setError(err.message || 'Check your connection to the animation library.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnimations();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-emerald-500 mb-4" />
        <p className="text-slate-500 text-sm font-medium animate-pulse uppercase tracking-[0.2em]">Loading Library...</p>
      </div>
    );
  }

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
           <h1 className="text-4xl font-black text-white font-['Outfit'] tracking-tight mb-2">Motion Assets</h1>
           <p className="text-slate-500 text-sm font-medium">Your collection of synthesized mathematical visualizations.</p>
        </div>
        <Link to="/app/create" className="btn-primary flex items-center space-x-2 py-3">
          <PlusCircle className="w-5 h-5" />
          <span>New Animation</span>
        </Link>
      </div>
      
      {/* Error state */}
      {error && (
        <div className="glass-card p-6 border-red-500/20 bg-red-500/5 mb-12 flex items-center space-x-4">
          <AlertCircle className="w-6 h-6 text-red-400" />
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {animations.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-32 glass-card border-dashed border-white/10"
        >
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10">
             <Video className="w-10 h-10 text-slate-700" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2 font-['Outfit'] tracking-tight">Your library is empty</h2>
          <p className="text-slate-500 text-sm max-w-[280px] text-center mb-10">
            Start your first animation journey by crafting a prompt.
          </p>
          <Link to="/app/create" className="btn-secondary">
             Generate First Animation
          </Link>
        </motion.div>
      ) : (
        // Animations Grid
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {animations.map((anim, idx) => (
            <motion.div
              key={anim.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group"
            >
              <div className="glass-card overflow-hidden border-white/5 group-hover:border-emerald-500/30 transition-all duration-300 group-hover:-translate-y-1">
                {/* Preview Container */}
                <div className="relative aspect-video bg-[#0a0a0c] flex items-center justify-center border-b border-white/5">
                  <video 
                    src={`${BACKEND_URL}${anim.file_path}`} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" 
                    muted 
                  />
                  
                  {/* Overlay Controls */}
                  <div className="absolute inset-0 bg-emerald-500/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-sm">
                     <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Play className="w-6 h-6 text-[#0a0a0c] fill-current" />
                     </button>
                  </div>

                  {/* Format Tag */}
                  <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md text-[10px] font-bold text-emerald-400 border border-white/10 uppercase tracking-widest">
                     {anim.file_type === 'video' ? 'MP4' : 'PNG'}
                  </div>
                </div>

                {/* Footer Info */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex-1 min-w-0 pr-4">
                     <p className="text-xs font-bold text-white truncate font-['Outfit'] tracking-tight mb-1">{anim.prompt}</p>
                     <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Generated {new Date().toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                     <button className="p-2 text-slate-500 hover:text-white transition-colors">
                        <ExternalLink className="w-4 h-4" />
                     </button>
                     <button className="p-2 text-slate-500 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                     </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
