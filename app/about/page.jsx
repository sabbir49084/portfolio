"use client";
import React from "react";
import { motion } from "framer-motion";

/* eslint-disable react/no-unescaped-entities */

import { 
  Code, 
  Award, 
  BookOpen, 
  Briefcase, 
  Coffee, 
  Users, 
  Zap, 
  Download,
  ShieldCheck,
  Terminal,
  Cpu
} from "lucide-react";

const stats = [
  { label: "Years Experience", value: "3+", icon: <Briefcase size={20} /> },
  { label: "Completed Projects", value: "50+", icon: <Zap size={20} /> },
  { label: "Happy Clients", value: "30+", icon: <Users size={20} /> },
  { label: "Cups of Coffee", value: "500+", icon: <Coffee size={20} /> },
];

const experiences = [
  {
    year: "2022 - Present",
    title: "Senior Full-stack Developer",
    company: "Tech Solutions Ltd.",
    desc: "Leading the development of complex web applications using Next.js and Node.js.",
  },
  {
    year: "2020 - 2022",
    title: "Junior Software Developer",
    company: "Softify Inc.",
    desc: "Built responsive UI components and integrated RESTful APIs.",
  },
];

const education = [
  {
    year: "2018 - 2022",
    title: "B.Sc in Computer Science",
    university: "State University",
    desc: "Specialized in Software Engineering and Network Security.",
  },
];

const skills = [
  { name: "Full-stack Development", level: "95%" },
  { name: "Ethical Hacking", level: "85%" },
  { name: "Next.js / React", level: "90%" },
  { name: "Cyber Security", level: "80%" },
];

export default function AboutPage() {
  return (
    <div className="bg-white dark:bg-[#050505] text-zinc-900 dark:text-white transition-colors duration-300 min-h-screen overflow-x-hidden">
      
      {/* 1. Hero Section */}
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-orange-600/10 border border-orange-600/20 text-orange-600 font-medium text-sm mb-2">
              Available for Hire
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              I'm <span className="text-orange-600">MehRaj Uddin</span>, <br />
              Digital Architect.
            </h1>
            <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              I bridge the gap between complex backend systems and intuitive frontend experiences. 
              As a Software Developer and Ethical Hacker, I don't just build apps; I secure them.
            </p>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-orange-600/20"
              >
                <Download size={18} /> Download CV
              </motion.button>
              <div className="flex gap-4 ml-2">
                <ShieldCheck className="text-zinc-400 hover:text-orange-600 cursor-pointer transition-colors" />
                <Terminal className="text-zinc-400 hover:text-orange-600 cursor-pointer transition-colors" />
                <Cpu className="text-zinc-400 hover:text-orange-600 cursor-pointer transition-colors" />
              </div>
            </div>
          </motion.div>

          {/* Profile Image with Fire Effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            {/* Animated Fire Background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-600 via-red-600 to-yellow-500 rounded-full blur-[60px] opacity-40 animate-pulse"></div>
            
            <div className="relative z-10 p-2 rounded-full border-2 border-orange-500/30 overflow-hidden shadow-[0_0_50px_rgba(234,88,12,0.3)]">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-zinc-900 bg-zinc-800">
                <img 
                  src="/profile.png" // Ensure this matches your public/profile.png path
                  alt="MehRaj Uddin" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
              </div>
              {/* Spinning Fire Ring */}
              <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-orange-600 border-r-red-500 animate-spin transition-all duration-[3000ms]"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-16 bg-zinc-50 dark:bg-zinc-900/30 border-y border-zinc-200 dark:border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="p-6 bg-white dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center space-y-1"
            >
              <div className="text-orange-600 flex justify-center mb-1">{item.icon}</div>
              <h3 className="text-3xl font-bold">{item.value}</h3>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Skill & Experience Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Skills (New Feature) */}
          <div className="space-y-10">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Code className="text-orange-600" /> Technical Expertise
            </h2>
            <div className="space-y-6">
              {skills.map((skill, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>{skill.name}</span>
                    <span className="text-orange-600">{skill.level}</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-orange-600"
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-10">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Briefcase className="text-orange-600" /> Career Journey
            </h2>
            <div className="space-y-8 border-l-2 border-zinc-200 dark:border-zinc-800 ml-3">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className="absolute w-3 h-3 bg-orange-600 rounded-full -left-[7px] top-2 outline outline-4 outline-white dark:outline-[#050505]"></div>
                  <span className="text-[10px] font-bold text-orange-600 bg-orange-600/10 px-2 py-0.5 rounded-full uppercase tracking-tighter">{exp.year}</span>
                  <h3 className="text-lg font-bold mt-1">{exp.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{exp.company}</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-500 mt-2 leading-relaxed">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Education & Why Me Section */}
      <section className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-1 space-y-6">
             <h2 className="text-2xl font-bold flex items-center gap-3">
                <Award className="text-orange-600" /> Education
              </h2>
              {education.map((edu, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                   <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">{edu.year}</span>
                   <h3 className="text-lg font-bold mt-1">{edu.title}</h3>
                   <p className="text-zinc-500 text-sm mb-2">{edu.university}</p>
                   <p className="text-xs text-zinc-400">{edu.desc}</p>
                </div>
              ))}
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-orange-600 text-white rounded-3xl space-y-4 shadow-xl shadow-orange-600/20">
              <Zap size={32} />
              <h4 className="text-xl font-bold">Rapid Development</h4>
              <p className="text-sm text-orange-100 opacity-90">I specialize in high-speed, high-quality development cycles without compromising security.</p>
            </div>
            <div className="p-8 bg-zinc-900 text-white rounded-3xl border border-zinc-800 space-y-4 shadow-xl">
              <ShieldCheck size={32} className="text-orange-600" />
              <h4 className="text-xl font-bold">Security First</h4>
              <p className="text-sm text-zinc-400">Every line of code is written with security in mind, leveraging my background in ethical hacking.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer / Contact Trigger */}
      <footer className="py-12 text-center border-t border-zinc-200 dark:border-zinc-800">
        <p className="text-sm text-zinc-500">© 2025 MehRaj Uddin. Crafted with Passion & Code.</p>
      </footer>

    </div>
  );
}