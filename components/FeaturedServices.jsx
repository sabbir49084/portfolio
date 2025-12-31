"use client";
import React from "react";
import { motion } from "framer-motion";

import { 
  Zap, 
  ShieldCheck, 
  Target, 
  ArrowUpRight, 
  Star 
} from "lucide-react";

const featured = [
  {
    id: 1,
    title: "Enterprise Software Dev",
    category: "Development",
    desc: "Building scalable, high-performance web applications with Next.js and secure cloud architecture.",
    icon: <Zap className="text-orange-600" />,
    stats: "99% Success Rate",
    color: "from-orange-600/20 to-orange-500/5"
  },
  {
    id: 2,
    title: "Advanced Security Audit",
    category: "Ethical Hacking",
    desc: "Comprehensive penetration testing and vulnerability assessment to bulletproof your digital assets.",
    icon: <ShieldCheck className="text-red-600" />,
    stats: "Zero Breaches",
    color: "from-red-600/20 to-red-500/5"
  },
  {
    id: 3,
    title: "Growth-Focus Marketing",
    category: "Meta Ads",
    desc: "Data-driven Meta and Google ad strategies designed to double your conversion rates and ROI.",
    icon: <Target className="text-blue-600" />,
    stats: "2.5x ROI Avg",
    color: "from-blue-600/20 to-blue-500/5"
  }
];

const FeaturedServices = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-widest">
            <Star size={14} fill="currentColor" /> Best Selling
          </div>
          <h2 className="text-4xl md:text-5xl font-black dark:text-white">
            My <span className="text-orange-600">Featured</span> Services
          </h2>
        </div>
        <p className="max-w-md text-zinc-500 dark:text-zinc-400 text-sm md:text-base">
          Our top-tier solutions are crafted to deliver maximum impact and security for businesses worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {featured.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative p-10 rounded-[2.5rem] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-600/10 transition-all duration-500"
          >
            {/* Background Gradient Blob */}
            <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${item.color} blur-3xl rounded-full group-hover:scale-150 transition-transform duration-700`}></div>

            <div className="relative z-10 space-y-6">
              {/* Icon & Badge */}
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-zinc-50 dark:bg-black border border-zinc-100 dark:border-zinc-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-inner">
                  {item.icon}
                </div>
                <span className="px-3 py-1 rounded-full bg-orange-600/10 text-orange-600 text-[10px] font-black uppercase tracking-tighter border border-orange-600/20">
                  {item.category}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-3">
                <h3 className="text-2xl font-bold dark:text-white leading-tight group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Stats & Link */}
              <div className="pt-6 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{item.stats}</span>
                </div>
                <button className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-orange-600 text-white flex items-center justify-center hover:scale-110 transition-all">
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedServices;