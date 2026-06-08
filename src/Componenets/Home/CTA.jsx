import React from 'react';
// 📸 ඔයාගේ background image එක මෙතනින් import කරගන්න (ෆයිල් එකේ නම සහ extension එක නිවැරදිව දෙන්න)
import ctaBg from '../../assets/images/hero-bg-1.png'; 

const CTA = () => {
  return (
    <section className="bg-[#050505] py-24 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      
      {/* 🌌 MAIN CTA CONTAINER WITH BACKGROUND IMAGE */}
      <div 
        className="max-w-[1240px] mx-auto rounded-3xl border border-gray-900/60 relative overflow-hidden min-h-[420px] flex flex-col items-center justify-center text-center p-8 md:p-16 bg-cover bg-center"
        style={{ backgroundImage: `url(${ctaBg})` }}
      >
        
        {/* 🔮 DARK OVERLAY & AMBIENT GLOWS (පසුබිම් රූපය උඩින් text ලස්සනට පේන්න) */}
        <div className="absolute inset-0 bg-[#050505]/75 backdrop-blur-[2px] z-0" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-purple-600/15 rounded-full blur-[90px] pointer-events-none z-0" />
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-600/15 rounded-full blur-[90px] pointer-events-none z-0" />

        {/* --- CONTENT AREA (Z-INDEX 10) --- */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          
          {/* Top Glassmorphism Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-6 shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-[10px] md:text-xs font-medium tracking-wide text-gray-300 font-mono">
              Dataly test SaaS analytics
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-tight">
            Start your <br className="sm:hidden" /> free trial today
          </h2>

          {/* Subtitle Description */}
          <p className="text-xs md:text-sm text-gray-400 max-w-md mx-auto leading-relaxed mb-8 font-light">
            Unlock the full potential of your data with our comprehensive SaaS analytics platform.
          </p>

          {/* Premium Purple Action Button */}
          <button className="relative group overflow-hidden px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium text-xs md:text-sm tracking-wide transition-all duration-300 hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_25px_rgba(147,51,234,0.3)] hover:shadow-[0_0_35px_rgba(147,51,234,0.5)] active:scale-98">
            <span className="relative z-10 flex items-center gap-2">
              Schedule a demo
            </span>
            {/* Inner Button Glow Effect on Hover */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

        </div>

      </div>
    </section>
  );
};

export default CTA;