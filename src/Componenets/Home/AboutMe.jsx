import React from 'react';
// Interior Design අන්තර්ගතයට ගැළපෙන සියලුම Lucide Icons
import { 
  Compass, 
  Layers, 
  Award, 
  Sparkles, 
  ArrowUpRight, 
  Box, 
  Palette, 
  Sofa 
} from 'lucide-react';

const AboutMe = () => {
  return (
    // Premium Matte Black Base Background (#07090e)
    <section className="bg-[#050505] text-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-20 max-w-xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500 block mb-3">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-emerald-600 leading-tight">
            Crafting Spaces That <br />
       
          </h2>
        </div>

        {/* Bento Grid Structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[220px]">
          
          {/* Box 1: The Main Intro + Architectural Compass Icon (More Visible) */}
          <div className="md:col-span-7 lg:col-span-5 md:row-span-2 bg-[#0d111a] border border-gray-800/30 p-8 sm:p-10 rounded-3xl flex flex-col justify-between group hover:border-gray-700/40 transition-all duration-300 relative overflow-hidden">
            {/* Opacity සහ Stroke Width වැඩි කර ඇත */}
            <div className="absolute -right-10 -bottom-10 text-gray-700/20 group-hover:text-gray-600/35 group-hover:scale-105 group-hover:-rotate-12 transition-all duration-500 pointer-events-none z-0">
              <Compass className="w-56 h-56 stroke-[0.6]" />
            </div>

            <div className="flex justify-between items-start relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#161b26] flex items-center justify-center border border-gray-800 text-gray-300">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium border border-gray-800 px-3 py-1 rounded-full">
                Design Philosophy
              </span>
            </div>
            <div className="mt-8 md:mt-0 relative z-10 max-w-[90%] md:max-w-[85%]">
              <h3 className="text-xl font-semibold mb-4 text-white leading-snug">
                I believe that a well-designed interior is not just seen; it is felt.
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                As an interior designer, I blend spatial functionality with visual poetry. My approach balances structural clean lines and organic textures to turn blank dimensions into sanctuaries of timeless comfort.
              </p>
            </div>
          </div>

          {/* Box 2: Designer Image Box */}
          <div className="md:col-span-5 lg:col-span-4 md:row-span-2 rounded-3xl overflow-hidden relative group border border-gray-800/30 bg-[#0d111a]">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
              alt="Lead Interior Designer Portfolio" 
              className="w-full h-full object-cover object-center grayscale-0 contrast-115 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-transparent opacity-90 pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs font-light tracking-widest uppercase text-blue-400 mb-0.5">Lead Designer</p>
              <h4 className="text-lg font-medium tracking-tight">Elena Rostova</h4>
            </div>
          </div>

          {/* Box 3: Experience / Stats + Structural Box Icon (More Visible) */}
          <div className="md:col-span-5 lg:col-span-3 bg-white text-[#07090e] p-8 rounded-3xl flex flex-col justify-between group relative overflow-hidden shadow-xl">
            {/* Dark Accent එකක් නිසා මෙහි Slate-300/40 පාවිච්චි කර ඇත */}
            <div className="absolute -right-6 -bottom-6 text-slate-300/40 group-hover:text-slate-400/50 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500 pointer-events-none z-0">
              <Box className="w-36 h-36 stroke-[0.8]" />
            </div>

            <div className="flex justify-between items-center relative z-10">
              <span className="text-xs tracking-widest text-gray-500 uppercase font-medium">Legacy</span>
              <Award className="w-5 h-5 text-[#07090e]" />
            </div>
            <div className="relative z-10">
              <div className="text-5xl font-bold tracking-tight mb-1 text-[#07090e]">06+</div>
              <p className="text-[11px] text-gray-600 uppercase tracking-wider font-semibold">
                Years Shaping Premium Spaces
              </p>
            </div>
          </div>

          {/* Box 4: Materials & Textures + Palette Icon (More Visible) */}
          <div className="md:col-span-7 lg:col-span-3 md:row-span-2 bg-[#0d111a] border border-gray-800/30 p-8 rounded-3xl flex flex-col justify-between group hover:border-gray-700/40 transition-all duration-300 relative overflow-hidden">
            {/* Opacity සහ Stroke Width වැඩි කර ඇත */}
            <div className="absolute -right-8 -bottom-8 text-gray-700/20 group-hover:text-gray-600/35 group-hover:rotate-12 transition-all duration-500 pointer-events-none z-0">
              <Palette className="w-40 h-40 stroke-[0.6]" />
            </div>

            <div className="relative z-10">
              <div className="w-10 h-10 rounded-full bg-[#161b26] flex items-center justify-center border border-gray-800 text-gray-300 mb-6">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">Material Focus</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light max-w-[90%]">
                Obsessed with the tactile experience. Heavily relying on raw marble, light oak, and pure linens to evoke quiet luxury.
              </p>
            </div>
            <div className="flex gap-1.5 mt-6 relative z-10">
              <div className="h-7 w-10 bg-zinc-700 rounded border border-zinc-600/40" title="Marble" />
              <div className="h-7 w-10 bg-amber-900/40 rounded border border-amber-800/40" title="Oak Wood" />
              <div className="h-7 w-10 bg-yellow-600/30 rounded border border-yellow-600/40" title="Brass" />
              <div className="h-7 w-10 bg-zinc-800 rounded border border-zinc-700" title="Linen" />
            </div>
          </div>

          {/* Box 5: Signature Style + Sofa Icon (More Visible) */}
          <div className="md:col-span-7 lg:col-span-6 bg-[#121620] border border-gray-800/20 p-8 rounded-3xl flex flex-col justify-between group hover:border-gray-700/40 transition-all duration-300 relative overflow-hidden">
            {/* Opacity සහ Stroke Width වැඩි කර ඇත */}
            <div className="absolute -right-6 -bottom-6 text-gray-700/25 group-hover:text-gray-600/40 group-hover:scale-105 transition-all duration-500 pointer-events-none z-0">
              <Sofa className="w-44 h-44 stroke-[0.6]" />
            </div>

            <div className="flex justify-between items-start relative z-10">
              <h3 className="text-base font-semibold">Signature Specialization</h3>
              <Sparkles className="w-4 h-4 text-blue-400" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 relative z-10 max-w-[75%]">
              <div>
                <div className="text-xs font-medium text-white">Minimalist Luxury</div>
                <div className="text-[11px] text-gray-400 font-light">Residential</div>
              </div>
              <div>
                <div className="text-xs font-medium text-white">Biophilic Concepts</div>
                <div className="text-[11px] text-gray-400 font-light">Eco-friendly</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-xs font-medium text-white">Bespoke Furniture</div>
                <div className="text-[11px] text-gray-400 font-light">Tailored Pieces</div>
              </div>
            </div>
          </div>

          {/* Box 6: Call to Action */}
          <div className="md:col-span-5 lg:col-span-3 bg-[white] text-black border border-gray-800/30 p-8 rounded-3xl flex items-center justify-between group hover:bg-white hover:text-[#07090e] cursor-pointer transition-all duration-300">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 group-hover:text-gray-400">
                Have a project?
              </p>
              <h4 className="text-sm font-medium">Let's Design Together</h4>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#161b26] text-white border border-gray-800 flex items-center justify-center group-hover:bg-[#07090e] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-sm">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutMe;