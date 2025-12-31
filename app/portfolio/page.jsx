"use client";
import Link from "next/link";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { 
  ExternalLink, Github, Eye, Filter, 
  Code, ShieldCheck, Megaphone, Palette, 
  ChevronRight, ArrowUpRight 
} from "lucide-react";

// ১. পোর্টফোলিও ডাটা (আপনার স্কিল অনুযায়ী)
const portfolioData = [
  {
    id: 1,
    title: "E-Commerce Ecosystem",
    category: "Development",
    desc: "Next.js 15 based high-performance store with Stripe integration.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Node.js", "Tailwind"],
    link: "#"
  },
  {
    id: 2,
    title: "Security Penetration Report",
    category: "Hacking",
    desc: "Comprehensive vulnerability assessment for a fintech startup.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    tags: ["Security", "Audit", "Kali"],
    link: "#"
  },
  {
    id: 3,
    title: "Brand Identity Design",
    category: "Designing",
    desc: "Minimalist brand guidelines and visual identity for 'Nexus'.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    tags: ["Figma", "UI/UX", "Branding"],
    link: "#"
  },
  {
    id: 4,
    title: "Viral Marketing Campaign",
    category: "Marketing",
    desc: "Generated 2M+ impressions through strategic Meta Ads.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Meta Ads", "ROI", "Analytics"],
    link: "#"
  },
  {
    id: 5,
    title: "API Gateway Firewall",
    category: "Hacking",
    desc: "Custom built firewall logic to prevent SQL injections.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    tags: ["Backend", "Python", "Sec"],
    link: "#"
  },
  {
    id: 6,
    title: "SaaS Dashboard UI",
    category: "Development",
    desc: "Complex data visualization dashboard with real-time updates.",
    image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "Charts", "Redux"],
    link: "#"
  }
];

const categories = ["All", "Development", "Hacking", "Marketing", "Designing"];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const filteredItems = filter === "All" 
    ? portfolioData 
    : portfolioData.filter(item => item.category === filter);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h2 className="text-orange-600 font-black uppercase tracking-[0.3em] text-sm">Case Studies</h2>
            <h1 className="text-5xl md:text-8xl font-black dark:text-white leading-[0.9] tracking-tighter uppercase">
              Selected <br /> <span className="text-zinc-300 dark:text-zinc-800 underline decoration-orange-600 decoration-8 underline-offset-8">Works</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-xs text-zinc-500 font-bold text-sm leading-relaxed uppercase tracking-widest"
          >
            Bridging the gap between complex systems and intuitive digital experiences through {filter} excellence.
          </motion.p>
        </div>

        {/* --- Filter Bar --- */}
        <div className="flex flex-wrap items-center gap-3 mb-16">
          <div className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === cat 
                  ? "bg-orange-600 text-white shadow-lg shadow-orange-600/20 scale-105" 
                  : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="hidden md:block h-[1px] flex-1 bg-zinc-200 dark:bg-zinc-800 ml-4" />
        </div>

        {/* --- Portfolio Grid --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay Info (Hover) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-600/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                    <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] mb-2">
                        {project.category}
                      </p>
                      <h3 className="text-2xl font-black text-white uppercase leading-tight mb-4">
                        {project.title}
                      </h3>
                      <div className="flex gap-4">
                        <Link href={project.link} className="p-3 bg-white text-black rounded-full hover:bg-black hover:text-white transition-colors">
                          <Eye size={20} />
                        </Link>
                        <Link href={project.link} className="p-3 bg-white text-black rounded-full hover:bg-black hover:text-white transition-colors">
                          <ArrowUpRight size={20} />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Top Category Badge (Static) */}
                  <div className="absolute top-6 left-6 px-4 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black text-white uppercase tracking-tighter">
                    {project.category}
                  </div>
                </div>

                {/* Content Below Image */}
                <div className="mt-6 px-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-black text-lg dark:text-white uppercase tracking-tighter group-hover:text-orange-600 transition-colors">
                      {project.title}
                    </h4>
                    <span className="text-zinc-300 dark:text-zinc-800 font-black text-xl">0{project.id}</span>
                  </div>
                  <p className="text-zinc-500 text-xs font-bold leading-relaxed line-clamp-2 uppercase">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-black text-zinc-400 dark:text-zinc-600 uppercase border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- Footer CTA --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 md:p-20 bg-zinc-950 rounded-[4rem] text-center border border-zinc-800 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-600/10 via-transparent to-transparent" />
          <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-8 relative z-10">
            Have a project in <span className="text-orange-600 underline underline-offset-4 decoration-4">Mind?</span>
          </h3>
          <button className="relative z-10 px-10 py-5 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-orange-600/30">
            Let's build something epic
          </button>
        </motion.div>

      </div>
    </div>
  );
}