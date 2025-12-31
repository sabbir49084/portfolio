"use client";
import React from "react";
import { motion } from "framer-motion";

import { 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Code2, 
  BarChart, 
  Cpu, 
  Globe 
} from "lucide-react";

// আপনার স্কিল অনুযায়ী ডাটাবেস
const allServices = [
  {
    id: 1,
    title: "Full-Stack Web Architecture",
    category: "Development",
    price: "$999",
    rating: "5.0",
    reviews: "48",
    icon: <Code2 className="text-orange-500" />,
    features: ["Next.js/React Specialist", "Scalable Backend", "API Integration"],
    glowColor: "group-hover:shadow-[0_0_50px_-12px_rgba(249,115,22,0.4)]"
  },
  {
    id: 2,
    title: "Cyber Security Penetration Testing",
    category: "Ethical Hacking",
    price: "$1499",
    rating: "4.9",
    reviews: "32",
    icon: <ShieldCheck className="text-red-500" />,
    features: ["Vulnerability Assessment", "Cloud Security", "Security Audit"],
    glowColor: "group-hover:shadow-[0_0_50px_-12px_rgba(239,68,68,0.4)]"
  },
  {
    id: 3,
    title: "Meta Ads & Growth Strategy",
    category: "Marketing",
    price: "$599",
    rating: "4.8",
    reviews: "120",
    icon: <Globe className="text-blue-500" />,
    features: ["High-Conversion Funnels", "Pixel Tracking", "Retargeting Ads"],
    glowColor: "group-hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.4)]"
  },
  {
    id: 4,
    title: "Search Engine Marketing (SEM)",
    category: "Marketing",
    price: "$450",
    rating: "4.7",
    reviews: "85",
    icon: <BarChart className="text-emerald-500" />,
    features: ["Google Ads Setup", "Keyword Optimization", "Performance Reports"],
    glowColor: "group-hover:shadow-[0_0_50px_-12px_rgba(16,185,129,0.4)]"
  },
  {
    id: 5,
    title: "Custom Desktop Software",
    category: "Development",
    price: "$1200",
    rating: "5.0",
    reviews: "15",
    icon: <Cpu className="text-purple-500" />,
    features: ["Cross-platform Apps", "Native Performance", "Database Design"],
    glowColor: "group-hover:shadow-[0_0_50px_-12px_rgba(168,85,247,0.4)]"
  }
];

const ServiceGrid = ({ activeCategory }) => {
  // ফিল্টারিং লজিক
  const filtered = activeCategory === "all" 
    ? allServices 
    : allServices.filter(s => s.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section className="py-10 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((service, index) => (
          <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={service.id}
            className={`group relative bg-white dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 transition-all duration-500 hover:-translate-y-2 ${service.glowColor}`}
          >
            {/* Top Row: Category & Rating */}
            <div className="flex justify-between items-center mb-8">
              <span className="px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 text-[10px] font-bold uppercase tracking-widest border border-zinc-200/50 dark:border-zinc-700/50">
                {service.category}
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
                <Star size={12} className="text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-bold text-yellow-600">{service.rating}</span>
                <span className="text-[10px] text-zinc-400">({service.reviews})</span>
              </div>
            </div>

            {/* Icon & Title */}
            <div className="space-y-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-black flex items-center justify-center border border-zinc-100 dark:border-zinc-800 group-hover:rotate-[10deg] transition-transform duration-500 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold dark:text-white leading-tight group-hover:text-orange-600 transition-colors">
                {service.title}
              </h3>
            </div>

            {/* Features List */}
            <div className="space-y-3 mb-10">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                  <CheckCircle2 size={16} className="text-orange-600 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Bottom Row: Price & Action */}
            <div className="flex items-center justify-between pt-6 border-t border-zinc-100 dark:border-zinc-800">
              <div>
                <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Starting Price</p>
                <p className="text-2xl font-black text-zinc-900 dark:text-white group-hover:text-orange-600 transition-colors">
                  {service.price}
                </p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-2 bg-zinc-900 dark:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-orange-600/20"
              >
                Book <ArrowRight size={16} />
              </motion.button>
            </div>

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-orange-600/0 via-transparent to-orange-600/0 group-hover:from-orange-600/5 transition-all duration-500 pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServiceGrid;