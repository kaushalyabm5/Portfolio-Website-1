import React from 'react';
// aw.jpg රටාවටම ගැළපෙන පිරිසිදු ලුසිඩ් අයිකන
import { Box, Compass, Layers, Lightbulb, Building2, Leaf } from 'lucide-react';

const Services = () => {
  const serviceList = [
    {
      id: 1,
      num: "01",
      label: "Visualization Studio",
      title: "3D Space Rendering",
      footerText: "Photorealistic Walkthroughs",
      iconClass: "bg-purple-600 text-white", // aw.jpg 1st Card: Purple
      icon: <Box className="w-5 h-5 stroke-[2]" />,
      graphic: (
        <div className="absolute right-0 bottom-0 w-32 h-32 opacity-40 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full text-purple-500 fill-none stroke-current stroke-[0.5]">
            <path d="M100,80 C80,60 60,90 40,70 C20,50 40,20 0,30" />
            <path d="M100,85 C82,65 62,95 42,75 C22,55 42,25 0,35" />
            <path d="M100,90 C84,70 64,100 44,80 C24,60 44,30 0,40" />
          </svg>
        </div>
      )
    },
    {
      id: 2,
      num: "02",
      label: "Architecture Studio",
      title: "Interior Architecture",
      footerText: "Structural Layout Planning",
      iconClass: "bg-blue-600 text-white", // aw.jpg 2nd Card: Blue
      icon: <Compass className="w-5 h-5 stroke-[2]" />,
      graphic: (
        <div className="absolute right-0 bottom-0 w-32 h-32 opacity-30 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-400 fill-none stroke-current stroke-[0.3] stroke-dasharray-[1,2]">
            <path d="M100,90 Q70,50 50,80 T0,40" />
            <path d="M100,95 Q72,55 52,85 T0,45" />
            <path d="M100,100 Q74,60 54,90 T0,50" />
          </svg>
        </div>
      )
    },
    {
      id: 3,
      num: "03",
      label: "Material Sourcing",
      title: "Furniture & Styling",
      footerText: "Tactile Luxury Curation",
      iconClass: "bg-amber-500 text-white", // aw.jpg 3rd Card: Yellow/Amber
      icon: <Layers className="w-5 h-5 stroke-[2]" />,
      graphic: (
        <div className="absolute right-0 bottom-0 w-28 h-28 opacity-40 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500 fill-none stroke-current stroke-[0.7]">
            <polygon points="100,100 60,100 100,40" />
            <polygon points="100,100 70,100 100,55" />
            <polygon points="100,100 80,100 100,70" />
          </svg>
        </div>
      )
    },
    {
      id: 4,
      num: "04",
      label: "Acoustics & Mood",
      title: "Lighting Design",
      footerText: "Architectural Light Play",
      iconClass: "bg-green-600 text-white", // aw.jpg 4th Card: Green
      icon: <Lightbulb className="w-5 h-5 stroke-[2]" />,
      graphic: (
        <div className="absolute right-4 bottom-4 w-24 h-24 opacity-40 pointer-events-none">
          <div className="w-full h-full grid grid-cols-5 gap-2 text-green-500">
            {[...Array(25)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-current rounded-full opacity-70" style={{ transform: `scale(${1 - (i / 35)})` }} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 5,
      num: "05",
      label: "Corporate Spaces",
      title: "Commercial Design",
      footerText: "Productive Office & Retail",
      iconClass: "bg-orange-500 text-white", // aw.jpg 5th Card: Orange
      icon: <Building2 className="w-5 h-5 stroke-[2]" />,
      graphic: (
        <div className="absolute right-0 bottom-0 w-32 h-32 opacity-30 pointer-events-none">
          {/* Circular grid lining style */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-orange-500 fill-none stroke-current stroke-[0.5]">
            <circle cx="100" cy="100" r="80" />
            <circle cx="100" cy="100" r="60" />
            <circle cx="100" cy="100" r="40" />
          </svg>
        </div>
      )
    },
    {
      id: 6,
      num: "06",
      label: "Eco-Luxury Studio",
      title: "Sustainable Concepts",
      footerText: "Biophilic & Green Interiors",
      iconClass: "bg-red-500 text-white", // aw.jpg 6th Card: Red
      icon: <Leaf className="w-5 h-5 stroke-[2]" />,
      graphic: (
        <div className="absolute right-4 bottom-4 w-28 h-28 opacity-40 pointer-events-none">
          {/* aw.jpg 6 වන කාඩ් එකේ වගේ abstract strokes/confetti lines */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-red-500 fill-none stroke-current stroke-[1.5] stroke-linecap-round">
            <line x1="80" y1="90" x2="90" y2="70" />
            <line x1="60" y1="85" x2="75" y2="65" />
            <line x1="70" y1="50" x2="85" y2="40" />
            <line x1="45" y1="75" x2="55" y2="55" />
            <line x1="90" y1="55" x2="95" y2="35" />
          </svg>
        </div>
      )
    }
  ];

  return (
    // Matte Black Base Background (#07090e)
    <section className="bg-[#050505] text-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-gray-900/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header (Center Aligned) */}
        <div className="mb-16 md:mb-20 max-w-xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500 block mb-3">
            03 / SERVICES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Elevating Dimensions into <br />
           
          </h2>
        </div>

        {/* 6-Card Symmetric Grid (Perfect 3 Columns on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          
          {serviceList.map((service) => (
            <div 
              key={service.id}
              className="bg-[#12141c] border border-gray-800/20 p-8 rounded-xl flex flex-col justify-between relative overflow-hidden group hover:bg-[#161922] transition-all duration-300 shadow-lg"
            >
              
              {/* Top Row: Icon Box & Number */}
              <div className="flex justify-between items-start relative z-10 w-full">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${service.iconClass} shadow-md`}>
                  {service.icon}
                </div>
                <span className="text-[11px] text-gray-500 font-medium tracking-wider">
                  SER-2026 // {service.num}
                </span>
              </div>

              {/* Middle Row: Label + Bold Title */}
              <div className="relative z-10 mt-4">
                <span className="text-xs text-gray-500 font-normal tracking-wide block mb-1">
                  {service.label}
                </span>
                <h3 className="text-xl font-bold text-gray-100 tracking-tight leading-snug group-hover:text-white transition-colors">
                  {service.title}
                </h3>
              </div>

              {/* Bottom Row: Footer Text */}
              <div className="relative z-10 mt-auto">
                <p className="text-xs text-gray-400 font-light tracking-wide">
                  {service.footerText}
                </p>
              </div>

              {/* aw.jpg Abstract Graphic Art */}
              {service.graphic}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;