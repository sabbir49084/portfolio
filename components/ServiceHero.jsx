"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Sparkles, Zap } from "lucide-react";

const ServiceHero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-orange-500/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mb-8"
        >
          <Sparkles size={16} className="text-orange-600 animate-spin-slow" />
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            Innovative Digital Solutions
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] mb-8 dark:text-white"
        >
          Elevate Your <span className="text-orange-600">Digital</span> <br />
          <span className="relative">
            Presence
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
              <path d="M1 10.5C50 3.5 150 3.5 299 10.5" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-zinc-500 dark:text-zinc-400 mb-10 leading-relaxed"
        >
          I combine <span className="text-zinc-900 dark:text-white font-semibold">Development</span>, 
          <span className="text-zinc-900 dark:text-white font-semibold text-orange-600 mx-1 underline">Security</span>, 
          and <span className="text-zinc-900 dark:text-white font-semibold">Meta Marketing</span> to build 
          high-performance digital ecosystems that convert.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button className="group relative px-8 py-4 bg-orange-600 text-white rounded-2xl font-bold flex items-center gap-2 overflow-hidden transition-all hover:pr-10">
            <span className="relative z-10">Start a Project</span>
            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-orange-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
          
          <button className="px-8 py-4 bg-transparent dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
            View Case Studies
          </button>
        </motion.div>

        {/* Trust Indicators (Iconic Features) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800 w-full"
        >
          <div className="flex items-center justify-center gap-3 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <ShieldCheck className="text-orange-600" />
            <span className="font-bold text-sm tracking-widest uppercase">Secured</span>
          </div>
          <div className="flex items-center justify-center gap-3 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <Zap className="text-orange-600" />
            <span className="font-bold text-sm tracking-widest uppercase">Fast</span>
          </div>
          <div className="flex items-center justify-center gap-3 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <Globe className="text-orange-600" />
            <span className="font-bold text-sm tracking-widest uppercase">Global</span>
          </div>
          <div className="flex items-center justify-center gap-3 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <Sparkles className="text-orange-600" />
            <span className="font-bold text-sm tracking-widest uppercase">Premium</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceHero;