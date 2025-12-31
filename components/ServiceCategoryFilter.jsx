"use client";
import React from "react";
import { motion } from "framer-motion";

import { 
  LayoutGrid, 
  Code2, 
  ShieldAlert, 
  BarChart3, 
  SearchIcon,
  Globe2 
} from "lucide-react";

const categories = [
  { id: "all", label: "All Services", icon: <LayoutGrid size={18} /> },
  { id: "dev", label: "Software Dev", icon: <Code2 size={18} /> },
  { id: "security", label: "Ethical Hacking", icon: <ShieldAlert size={18} /> },
  { id: "marketing", label: "Meta Marketing", icon: <Globe2 size={18} /> },
  { id: "sem", label: "Search Engine", icon: <SearchIcon size={18} /> },
  { id: "analytics", label: "Marketing Analytics", icon: <BarChart3 size={18} /> },
];

const ServiceCategoryFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <section className="py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center space-y-8">
          
          {/* Section Label */}
          <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-[0.3em]">
            <span className="w-8 h-[1px] bg-orange-600"></span>
            Filter Expertise
            <span className="w-8 h-[1px] bg-orange-600"></span>
          </div>

          {/* Filter Chips Container */}
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="relative group flex items-center gap-2.5 px-6 py-3.5 rounded-2xl transition-all duration-300"
                >
                  {/* Background Layer */}
                  <div className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                    isActive 
                    ? "bg-orange-600 shadow-[0_10px_30px_-10px_rgba(234,88,12,0.4)]" 
                    : "bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group-hover:border-orange-600/50"
                  }`}></div>

                  {/* Icon & Label */}
                  <span className={`relative z-10 transition-colors duration-300 ${
                    isActive ? "text-white" : "text-zinc-500 dark:text-zinc-400 group-hover:text-orange-600"
                  }`}>
                    {cat.icon}
                  </span>
                  <span className={`relative z-10 text-sm font-bold tracking-tight transition-colors duration-300 ${
                    isActive ? "text-white" : "text-zinc-600 dark:text-zinc-300 group-hover:text-orange-600"
                  }`}>
                    {cat.label}
                  </span>

                  {/* Active Indicator Dot */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeDot"
                      className="relative z-10 w-1.5 h-1.5 bg-white rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Category Description (Optional Highlight) */}
          <motion.p 
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-zinc-400 font-medium italic"
          >
            {activeCategory === "all" ? "Showing all premium digital solutions" : `Displaying specialized ${activeCategory} services`}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default ServiceCategoryFilter;