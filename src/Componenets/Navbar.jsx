import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Responsive width සකස් කළා: Mobile වලදී 92%, Tablets වලදී 85%, Desktop වලදී 80%
    // lg: (1024px) breakpoint එකෙන් තමයි desktop links සහ mobile menu එක මාරු වෙන්නේ (Tablets වලට සුපිරියටම ගැලපෙන්න)
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] sm:w-[85%] lg:w-[80%] z-50 bg-[#07090e]/75 backdrop-blur-md px-5 sm:px-8 lg:px-12 py-3.5 sm:py-4 border border-gray-800/40 rounded-full shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-emerald-500 font-bold text-xl sm:text-2xl tracking-wide flex items-center select-none">
          Frank<span className="text-emerald-500 text-2xl sm:text-3xl leading-none ml-0.5">.</span>
        </div>

        {/* Desktop & Laptop Links (lg: سے දර්ශනය වේ - iPad Landscape/Desktops) */}
        <div className="hidden lg:flex items-center lg:space-x-8 xl:space-x-12 text-sm font-medium tracking-wide">
          <a href="#home" className="text-emerald-500 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-emerald-500 after:rounded-full">Home</a>
          <a href="#blog" className="text-gray-400 hover:text-white transition-colors">Blog</a>
          <a href="#collections" className="text-gray-400 hover:text-white transition-colors">Collections</a>
          <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
        </div>

        {/* CTA Button (lg: වලින් පස්සේ විතරක් පෙන්වයි) */}
        <div className="hidden lg:block">
          <button className="border cursor-pointer border-emerald-600 hover:border-emerald-400 text-emerald-500 text-xs font-semibold uppercase tracking-wider px-5 py-2 rounded-full transition-all duration-300">
            Get Started
          </button>
        </div>

        {/* Mobile & Tablet Menu Button (lg:hidden මගින් iPad Portrait වලදීත් මේක පෙනේ) */}
        <div className="lg:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-white hover:text-blue-400 focus:outline-none flex items-center p-1 transition-colors"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full mt-3 bg-[#07090e]/95 backdrop-blur-lg border border-gray-800/60 px-6 py-6 flex flex-col space-y-4 text-center rounded-3xl shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <a href="#home" className="text-white font-medium py-1 hover:text-blue-400 transition-colors" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#blog" className="text-gray-400 py-1 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Blog</a>
          <a href="#collections" className="text-gray-400 py-1 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Collections</a>
          <a href="#contact" className="text-gray-400 py-1 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
          <button className="border border-gray-600 text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-full w-full mt-2 hover:border-white transition-colors">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;