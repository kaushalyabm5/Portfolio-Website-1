import React, { useEffect, useRef } from 'react';
import { Users, Mail, MessageSquare, Headphones, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const badgesRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%", 
        toggleActions: "play none none none",
      }
    });

    // 1. කාඩ්පත් සුමටව ඉහළට මතුවීම
    tl.to(cardsRef.current, {
      opacity: 1,
      y: 0,
      stagger: 0.12,
      duration: 0.6,
      ease: "power3.out"
    });

    // 2. මැද තියෙන ඊතල බොත්තම් ටික ලස්සනට Pop-In වීම
    tl.to(badgesRef.current, {
      opacity: 1,
      scale: 1,
      stagger: 0.08,
      duration: 0.4,
      ease: "back.out(2.5)"
    }, "-=0.4");

  }, []);

  // මොබයිල් වලදී පහළටත්, ඩෙස්ක්ටොප් වලදී දකුණටත් හැරෙන Responsive Arrow Badge එක
  const ProcessArrowBadge = ({ index, color }) => (
    <div 
      ref={(el) => (badgesRef.current[index] = el)}
      className="flex items-center justify-center py-4 xl:py-0 px-0 xl:px-6 opacity-0 scale-50 pointer-events-none"
    >
      <div className="relative flex items-center justify-center">
        {/* Glow Effects */}
        <div 
          className="absolute w-12 h-12 rounded-full blur-md opacity-25"
          style={{ backgroundColor: color }}
        />
        {/* 🎯 Rounded Icon Wrapper: මොබයිල් වලදී පහළට හැරේ (rotate-90), ලොකු screen වලදී දකුණට (xl:rotate-0) */}
        <div 
          className="w-10 h-10 rounded-full bg-[#09090b] border flex items-center justify-center shadow-2xl z-10 transform rotate-90 xl:rotate-0 transition-transform duration-300"
          style={{ borderColor: `${color}30` }}
        >
          <ArrowRight 
            className="w-4 h-4" 
            style={{ color: color }} 
            strokeWidth={2.5}
          />
        </div>
      </div>
    </div>
  );

  return (
    <section ref={containerRef} className="bg-[#050505] text-white py-32 px-4 md:px-8 lg:px-16 relative overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-purple-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto relative">
        
        {/* Section Header */}
        <div className="mb-32 text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 block mb-3">
            04 // WORKFLOW PIPELINE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-2xl mx-auto leading-tight">
            Seamless Execution Through 
          
          </h2>
        </div>

        {/* --- MAIN RESPONSIVE PIPELINE LAYOUT --- */}
        {/* මොබයිල්/ටැබ්ලට් වලදී තිරස්ව (flex-col) සහ Desktop වලදී එක පෙළට (xl:flex-row) සකස් වේ */}
        <div className="flex flex-col xl:flex-row justify-center xl:justify-between items-center w-full">
          
          {/* CARD 1: CLIENTS */}
          <div 
            ref={(el) => (cardsRef.current[0] = el)}
            className="w-full max-w-[260px] bg-[#0b0b0d]/95 border border-gray-900/80 p-6 rounded-xl flex flex-col justify-between min-h-[390px] opacity-0 transform translate-y-8 transition-all duration-300 hover:border-purple-500/30 hover:bg-[#0c0c10]"
          >
            <div>
              <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-2.5">Clients</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">Unqualified requests are hard to cluster and redirect to the right team environment efficiently.</p>
            </div>
            
            <div className="my-6 flex justify-center items-center py-2 relative">
              <div className="absolute inset-0 bg-purple-500/5 rounded-full blur-xl" />
              <div className="flex items-end gap-2 relative z-10 text-purple-500/80">
                <Users className="w-6 h-6 opacity-40" />
                <Users className="w-11 h-11 text-purple-400 drop-shadow-[0_0_12px_rgba(168,85,247,0.35)]" />
                <Users className="w-6 h-6 opacity-40" />
              </div>
            </div>
            <div className="text-[10px] text-gray-600 font-mono">STEP_NODE // 01</div>
          </div>

          {/* ARROW 1 */}
          <ProcessArrowBadge index={0} color="#a855f7" />

          {/* CARD 2: REQUESTS */}
          <div 
            ref={(el) => (cardsRef.current[1] = el)}
            className="w-full max-w-[260px] bg-[#0b0b0d]/95 border border-gray-900/80 p-6 rounded-xl flex flex-col justify-between min-h-[390px] opacity-0 transform translate-y-8 transition-all duration-300 hover:border-indigo-500/30 hover:bg-[#0c0c10]"
          >
            <div>
              <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-2.5">Requests</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">Centralized automation filters raw inquiries into clean, actionable data streams.</p>
            </div>

            <div className="my-4 flex justify-center items-center h-28 relative">
              <div className="absolute w-20 h-20 border border-dashed border-indigo-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-24 h-24 border border-dotted border-indigo-500/10 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
              
              <Mail className="w-2.5 h-2.5 text-indigo-400/40 absolute top-4 left-6" />
              <Mail className="w-2.5 h-2.5 text-purple-400/50 absolute bottom-6 right-4" />
              
              <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)] relative z-10">
                <Mail className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-medium text-gray-300 mb-0.5">Data Clustering</h4>
              <p className="text-[10px] text-gray-500">Synthesizing raw data flows.</p>
            </div>
          </div>

          {/* ARROW 2 */}
          <ProcessArrowBadge index={1} color="#6366f1" />

          {/* CARD 3: CUSTOMER SUPPORT */}
          <div 
            ref={(el) => (cardsRef.current[2] = el)}
            className="w-full max-w-[260px] bg-[#0b0b0d]/95 border border-gray-900/80 p-6 rounded-xl flex flex-col justify-between min-h-[390px] opacity-0 transform translate-y-8 transition-all duration-300 hover:border-cyan-500/30 hover:bg-[#0c0c10]"
          >
            <div>
              <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-2.5">Customer Support</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">Smart matrix distribution rules handle tasks without consideration of overlapping bottlenecks.</p>
            </div>

            <div className="my-4 grid grid-cols-3 gap-1.5 justify-items-center items-center py-2 px-3 border border-gray-950 bg-[#070709] rounded-xl relative">
              <div className="text-gray-800 text-[10px] font-mono">✦</div>
              <Headphones className="w-3.5 h-3.5 text-cyan-400/80" />
              <div className="text-gray-800 text-[10px] font-mono">✦</div>
              <MessageSquare className="w-3.5 h-3.5 text-purple-400/70" />
              <div className="w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[9px] text-cyan-400">⚡</div>
              <UserCheck className="w-3.5 h-3.5 text-indigo-400/70" />
              <div className="text-gray-800 text-[10px] font-mono">✦</div>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/70" />
              <div className="text-gray-800 text-[10px] font-mono">✦</div>
            </div>

            <div className="text-[10px] text-gray-600 font-mono">ROUTING_MATRIX // 03</div>
          </div>

          {/* ARROW 3 */}
          <ProcessArrowBadge index={2} color="#06b6d4" />

          {/* CARD 4: TBD TARGET EXECUTION */}
          <div 
            ref={(el) => (cardsRef.current[3] = el)}
            className="w-full max-w-[260px] bg-[#0b0b0d]/95 border border-gray-900/80 p-6 rounded-xl flex flex-col justify-between min-h-[390px] opacity-0 transform translate-y-8 transition-all duration-300 hover:border-pink-500/30 hover:bg-[#0c0c10]"
          >
            <div>
              <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-2.5">TBD Execution</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">Resolving architectural dependency loops into final master production checkpoints.</p>
            </div>

            <div className="my-4 flex justify-center items-center h-24 relative">
              <svg className="w-24 h-24 text-pink-500/20 absolute" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                <path d="M 50,10 A 40,40 0 0,1 90,50" fill="none" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" className="opacity-60" />
              </svg>
              <div className="flex flex-col items-center gap-0.5 relative z-10">
                <div className="w-8 h-8 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
                  <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                </div>
                <span className="text-[8px] font-mono tracking-widest text-gray-600 uppercase">End Node</span>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-medium text-gray-300 mb-0.5">Knowledge Sync</h4>
              <p className="text-[10px] text-gray-500">Realizing active delivery.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Process;