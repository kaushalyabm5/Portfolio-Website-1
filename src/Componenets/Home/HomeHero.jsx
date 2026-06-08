import React from 'react';
// Lucide React Icons සහ Scroll Indicator එකට ArrowDown Icon එක import කර ගැනීම

// src/assets/images folder එකෙන් background image එක import කර ගැනීම
import heroBg from '../../assets/images/hero-bg-1.png'; 
import { FaArrowDown, FaFacebook, FaLinkedin, FaLongArrowAltDown, FaLongArrowAltUp, FaTwitter } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

const HomeHero = () => {
  return (
    // bg-[#000000] (pure black) එක පසුබිමට දමා තිබේ
    <section className="relative min-h-screen bg-[#000000] text-white flex items-center pt-24 overflow-hidden px-6 md:px-12 lg:px-20">
      
      {/* Background Image Div:
        මේකට absolute inset-0 දීලා මුළු screen එකම වැහුවා.
        opacity-40 පාවිච්චි කරලා image එකේ opacity එක විතරක් අඩු කළා (text වලට බලපෑමක් වෙන්නේ නැහැ).
      */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 pointer-events-none z-0"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Background overlay - Image එක තවත් ඩාර්ක් කරලා text කැපිලා පේන්න */}
      <div className="absolute inset-0 bg-black/5 pointer-events-none z-0" />

      {/* Content Container (z-10 දමා image එකට උඩින් ගෙනැත් ඇත) */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12 h-full">
        
        {/* Left Side Content */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-8 z-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15]">
            Frank Martin <br />
            <span className="text-emerald-400">Interior Designer</span>
          </h1>
          
        {/* 📁 See My Portfolio Button */}
<div className="flex items-center space-x-4 group cursor-pointer w-fit">
  {/* Animated Circle Wrapper */}
  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-400/40 group-hover:scale-110 transition-transform duration-300">
    {/* 🎯 React Icon එකක් ලෙස වෙනස් කරන ලද නව Arrow Icon එක */}
    <FiArrowUpRight className="w-4 h-4 text-emerald-400 transition-transform duration-300 rotate-90" />
  </div>
  
  {/* Text Component */}
  <span className="text-xs font-semibold tracking-widest uppercase text-emerald-400 group-hover:text-white transition-colors duration-300">
    See My Portfolio
  </span>
</div>

          {/* Footer Info (Credits) */}
          <div className="pt-12 border-t border-gray-800/40 hidden lg:block w-fit">
            <p className="text-[12px] text-neutral-400 max-w-xs leading-relaxed tracking-wide">
              Photo by Rik Oostenbroek on behance, Self initiated experimental series inspired by natural curves driven by colours.
            </p>
          </div>
        </div>

        {/* Empty Space in Center */}
        <div className="hidden lg:block lg:col-span-3" />

        {/* Right Side Info */}
        <div className="lg:col-span-3 flex flex-col justify-end h-full lg:text-right lg:pl-6 pb-12 lg:pb-0">
          {/* Small Feature Description */}
          <div className="lg:max-w-[220px] lg:ml-auto bg-[#07090e]/40 lg:bg-transparent p-4 lg:p-0 rounded-lg backdrop-blur-sm lg:backdrop-blur-none">
            <p className="text-[12px] text-neutral-400 leading-relaxed font-light">
              Learn how to use the Curves feature in Premiere Pro to make quick and precise color adjustments to achieve natural-looking results.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Footer for Mobile & Social Icons - (Pure Lucide Icons විතරක් දමා ඇත) */}
      <div className="absolute bottom-6 left-6 md:left-12 lg:left-20 z-20 flex items-center space-x-5 text-emerald-400">
        <a href="#facebook" className="hover:text-white transition-colors p-1.5 border border-transparent hover:border-gray-800 rounded-full group">
          <FaFacebook className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </a>
        <a href="#twitter" className="hover:text-white transition-colors p-1.5 border border-transparent hover:border-gray-800 rounded-full group">
          <FaTwitter className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </a>
        <a href="#linkedin" className="hover:text-white transition-colors p-1.5 border border-transparent hover:border-gray-800 rounded-full group">
          <FaLinkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </a>
      </div>

      {/* Bottom Scroll Indicator - (මේකටත් Lucide ArrowDown Icon එක දැම්මා) */}
      <div className="absolute bottom-6 right-6 md:right-12 lg:right-20 z-20 hidden md:block">
        <button className="w-9 h-9 rounded-full border border-emerald-800 flex items-center justify-center hover:border-white transition-all text-emerald-400 hover:text-white  group">
          <FaArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>

    </section>
  );
};

export default HomeHero;