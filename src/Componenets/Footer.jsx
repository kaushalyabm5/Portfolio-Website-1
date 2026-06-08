import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-gray-900/60 text-gray-400 py-12 px-4 md:px-8 lg:px-16 font-sans">
      <div className="max-w-[1240px] mx-auto">
        
        {/* ─── TOP SECTION ─── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10 border-b border-gray-900/60">
          
          {/* 1. LEFT: NAME */}
          <div className="text-xl font-bold text-white tracking-tight text-center md:text-left">
            Frank<span className="text-purple-500">.</span>
          </div>

          {/* RIGHT SIDE GROUP: LINKS & SOCIALS CENTERED */}
          <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 w-full md:w-auto justify-center md:justify-end">
            
            {/* 2. MIDDLE-RIGHT: NAV LINKS */}
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-wide">
              <a href="#home" className="hover:text-white transition-colors duration-300">Home</a>
              <a href="#about" className="hover:text-white transition-colors duration-300">About</a>
              <a href="#works" className="hover:text-white transition-colors duration-300">Works</a>
              <a href="#services" className="hover:text-white transition-colors duration-300">Services</a>
              <a href="#contact" className="hover:text-white transition-colors duration-300">Contact</a>
            </nav>

            {/* 3. FAR-RIGHT: SOCIAL LINKS */}
            <div className="flex items-center gap-4">
              <a href="#facebook" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300" aria-label="Facebook">
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a href="#instagram" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300" aria-label="Instagram">
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
              <a href="#twitter" className="w-8 h-8 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300" aria-label="Twitter">
                <FaTwitter className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

        {/* ─── BOTTOM SECTION ─── */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-[10px] md:text-[11px] text-gray-600 font-mono tracking-wide">
          
          {/* Copyright text */}
          <div className="text-center sm:text-left">
            © {currentYear} FRANK. ALL RIGHTS RESERVED.
          </div>

          {/* Extra Legal Links */}
          <div className="flex gap-6 justify-center sm:justify-end">
            <a href="#privacy" className="hover:text-gray-400 transition-colors duration-300">PRIVACY POLICY</a>
            <a href="#terms" className="hover:text-gray-400 transition-colors duration-300">TERMS OF SERVICE</a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;