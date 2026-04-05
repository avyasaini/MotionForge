// src/views/DashboardLayout.jsx
import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, PlusCircle, User, LogOut, Menu, Sparkles, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const SidebarContent = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const linkClasses = ({ isActive }) =>
    `flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-200 group ${
      isActive 
        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]" 
        : "text-slate-400 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <div className="flex flex-col h-full py-8">
      {/* Brand */}
      <div className="px-6 mb-12">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-['Outfit']">
            MotionForge
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        <div className="px-4 mb-4">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Workspace</span>
        </div>
        
        <NavLink to="/app/User Hub" className={linkClasses}>
          <Home className="w-5 h-5" />
          <span className="flex-1 font-medium">Motion Assets</span>
          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </NavLink>

        <NavLink to="/app/create" className={linkClasses}>
          <PlusCircle className="w-5 h-5" />
          <span className="flex-1 font-medium">Generate Visual</span>
          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </NavLink>
      </nav>

      {/* Footer Actions */}
      <div className="px-4 mt-auto space-y-2">
        <button className="flex items-center space-x-3 w-full px-4 py-3 text-slate-400 hover:text-white transition-colors">
          <User className="w-5 h-5" />
          <span className="font-medium text-sm">Account Settings</span>
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-4 py-3 text-red-400/70 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
};

const DashboardLayout = () => {
  return (
    <div className="min-h-screen w-full flex bg-[#0a0a0c] text-slate-200">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-72 flex-col border-r border-white/5 bg-[#0a0a0c] sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-md sticky top-0 z-40">
           <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-white tracking-tight">MotionForge</span>
           </div>
           {/* Add Mobile Menu Toggle if needed, but for portfolio simplicity we can keep it clean */}
        </header>

        <main className="flex-1 relative z-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
