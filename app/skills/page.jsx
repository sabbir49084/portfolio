"use client";
import React from "react";
import { motion } from "framer-motion";

import { 
  Code, ShieldCheck, Megaphone, Palette, 
  Terminal, Globe, Zap, Cpu, Database, 
  Layers, Lock, LineChart, Layout
} from "lucide-react";

// ১. স্কিল ডাটা ক্যাটাগরি অনুযায়ী
const skillCategories = [
  {
    title: "Software Development",
    icon: <Code className="text-orange-600" size={32} />,
    skills: [
      { name: "Next.js 15", level: 95 },
      { name: "Node.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "PostgreSQL", level: 80 }
    ],
    desc: "Building scalable, high-performance full-stack applications with modern architecture."
  },
  {
    title: "Cyber Security",
    icon: <ShieldCheck className="text-red-600" size={32} />,
    skills: [
      { name: "Penetration Testing", level: 92 },
      { name: "Network Security", level: 88 },
      { name: "Ethical Hacking", level: 90 },
      { name: "Security Audit", level: 85 }
    ],
    desc: "Identifying vulnerabilities and securing digital assets with advanced defense tactics."
  },
  {
    title: "Digital Marketing",
    icon: <Megaphone className="text-blue-600" size={32} />,
    skills: [
      { name: "Meta Ads (High ROI)", level: 98 },
      { name: "SEO Optimization", level: 90 },
      { name: "Brand Strategy", level: 85 },
      { name: "Data Analytics", level: 92 }
    ],
    desc: "Scaling businesses through data-driven marketing and high-conversion ad campaigns."
  },
  {
    title: "UI/UX & Design",
    icon: <Palette className="text-purple-600" size={32} />,
    skills: [
      { name: "Figma UI Design", level: 95 },
      { name: "Brand Identity", level: 88 },
      { name: "Motion Graphics", level: 80 },
      { name: "User Research", level: 85 }
    ],
    desc: "Creating visually stunning and user-centric interfaces that convert."
  }
];

// ২. এনিমেশন ভেরিয়েন্ট
const containerVars = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVars = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Hero Section --- */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="text-orange-600 font-black uppercase tracking-[0.4em] text-[10px]">Technical Arsenal</h2>
            <h1 className="text-5xl md:text-8xl font-black dark:text-white leading-[0.9] tracking-tighter uppercase italic">
              Core <br /> <span className="text-zinc-300 dark:text-zinc-800 not-italic">Competencies</span>
            </h1>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-xs text-zinc-500 font-bold text-sm leading-relaxed uppercase tracking-widest"
          >
            A multidisciplinary approach to digital problem solving—combining security, code, and growth.
          </motion.p>
        </div>

        {/* --- Skills Grid --- */}
        <motion.div 
          variants={containerVars}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skillCategories.map((cat, index) => (
            <motion.div 
              key={index}
              variants={itemVars}
              className="group p-10 bg-zinc-50 dark:bg-zinc-900/40 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 hover:border-orange-600/30 transition-all duration-500 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start justify-between mb-8">
                <div className="p-5 bg-white dark:bg-black rounded-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
                  {cat.icon}
                </div>
                <span className="text-[10px] font-black text-zinc-300 dark:text-zinc-800 uppercase tracking-widest">
                  Category 0{index + 1}
                </span>
              </div>

              <h3 className="text-3xl font-black dark:text-white uppercase tracking-tighter mb-4 italic group-hover:text-orange-600 transition-colors">
                {cat.title}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm font-bold uppercase tracking-wide leading-relaxed mb-10">
                {cat.desc}
              </p>

              {/* Progress Bars */}
              <div className="space-y-6">
                {cat.skills.map((skill, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black dark:text-zinc-300 uppercase tracking-widest">{skill.name}</span>
                      <span className="text-[10px] font-black text-orange-600 uppercase">{skill.level}%</span>
                    </div>
                    <div className="h-[2px] w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-orange-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Extra Tools Section --- */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 pt-20 border-t border-zinc-100 dark:border-zinc-900"
        >
          <h4 className="text-center text-[10px] font-black text-zinc-400 uppercase tracking-[0.5em] mb-12">Stack Utilities</h4>
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all">
            <Layers size={32} className="dark:text-white" />
            <Cpu size={32} className="dark:text-white" />
            <Database size={32} className="dark:text-white" />
            <Terminal size={32} className="dark:text-white" />
            <Lock size={32} className="dark:text-white" />
            <Globe size={32} className="dark:text-white" />
          </div>
        </motion.section>

      </div>
    </div>
  );
}