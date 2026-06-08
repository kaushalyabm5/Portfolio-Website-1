import React from 'react';
// Interior Design ව්‍යාපෘති සඳහා ගැළපෙන Lucide Icons
import { 
  ArrowUpRight, 
  Home, 
  Building2, 
  TreePine, 
  Coffee 
} from 'lucide-react';

const Projects = () => {
  // Premium Interior Design ව්‍යාපෘති දත්ත (Data)
  const projectList = [
    {
      id: 1,
      title: "The Obsidian Penthouse",
      category: "Residential / Minimalist Luxury",
      location: "New York, NY",
      year: "2025",
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
      icon: <Home className="w-44 h-44 stroke-[0.5]" />
    },
    {
      id: 2,
      title: "Aura Wellness Studio",
      category: "Commercial / Biophilic Design",
      location: "Los Angeles, CA",
      year: "2026",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
      icon: <TreePine className="w-44 h-44 stroke-[0.5]" />
    },
    {
      id: 3,
      title: "Monolith HQ Lounge",
      category: "Corporate / Brutalist Warmth",
      location: "London, UK",
      year: "2024",
      img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
      icon: <Building2 className="w-44 h-44 stroke-[0.5]" />
    },
    {
      id: 4,
      title: "Roast & Co. Flagship",
      category: "Hospitality / Mid-Century Modern",
      location: "Milan, Italy",
      year: "2025",
      img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
      icon: <Coffee className="w-44 h-44 stroke-[0.5]" />
    }
  ];

  return (
    // Matte Black Base Background (#07090e)
    <section className="bg-[#050505] text-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-gray-900/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header (Center Aligned) */}
        <div className="mb-16 md:mb-20 max-w-xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500 block mb-3">
            02 / SELECTED WORK
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Curated Spaces
          </h2>
        </div>

        {/* Symmetric Grid Structure (All cards are exactly the same size) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-[380px] sm:auto-rows-[420px]">
          
          {projectList.map((project) => (
            <div 
              key={project.id}
              className="bg-[#050505] border border-gray-800/30 rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-gray-700/50 transition-all duration-500 relative"
            >
              
              {/* Image Container with Elegant Grayscale Transition */}
              <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-full object-cover object-center grayscale-0 contrast-110 opacity-35 group-hover:grayscale-0 group-hover:opacity-65 group-hover:scale-103 transition-all duration-700 ease-out"
                />
                {/* Dark Vignette Overlay for Premium Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent opacity-95" />
              </div>

              {/* Background Luxury Content Icon (Highly Visible & Responsive) */}
              <div className="absolute -right-8 -bottom-8 text-gray-700/25 group-hover:text-gray-600/40 group-hover:scale-105 group-hover:-rotate-12 transition-all duration-500 pointer-events-none z-10">
                {project.icon}
              </div>

              {/* Card Top: Details & Interaction */}
              <div className="p-8 flex justify-between items-start relative z-20 w-full">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-blue-400 font-medium border border-blue-500/20 bg-blue-500/5 px-3 py-1 rounded-full backdrop-blur-sm">
                    {project.location} • {project.year}
                  </span>
                </div>
                
                {/* Minimalist View Project Arrow Button */}
                <div className="w-9 h-9 rounded-full bg-[#161b26]/80 text-white border border-gray-800 flex items-center justify-center group-hover:bg-white group-hover:text-[#07090e] group-hover:scale-110 transition-all duration-300 shadow-md backdrop-blur-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Card Bottom: Project Title & Category */}
              <div className="p-8 relative z-20 max-w-[85%] mt-auto">
                <h3 className="text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-xs text-gray-400 font-light tracking-wide">
                  {project.category}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;