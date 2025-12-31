"use client";
import Link from "next/link";
import React, { use, useEffect, useState } from "react"; // 'use";
import { motion } from "framer-motion";

import { 
  Star, CheckCircle2, ShieldCheck, Clock, 
  CreditCard, ArrowRight, MessageSquare, 
  Zap, Globe, ChevronRight, Play, Award, Loader2
} from "lucide-react";

// Demo Data (Admin theke pore asbe, ekhon just UI er jonno)
const demoService = {
  id: "1",
  category: "Development",
  title: "Enterprise Full-Stack Software Development",
  rating: 4.9,
  reviews: 128,
  description: "Build scalable, high-performance web applications with cutting-edge tech stacks. We focus on security, speed, and user experience to ensure your business stays ahead of the competition.",
  price: { Basic: 499, Pro: 899, Enterprise: 1499 },
  features: ["Custom UI/UX Design", "API Integration", "Cloud Deployment", "24/7 Priority Support", "Security Audit"],
  cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  related: [
    { id: "2", title: "Ethical Hacking & Audit", price: "$799", icon: <ShieldCheck className="text-red-500" size={18} /> },
    { id: "3", title: "Meta Ads Marketing", price: "$299", icon: <Globe className="text-blue-500" size={18} /> }
  ]
};

export default function ServiceDetails({ params }) {
  // Next.js 15+ er jonno params unwrapping
  const unwrappedParams = use(params); 
  const id = unwrappedParams.id;

  const [selectedPlan, setSelectedPlan] = useState("Pro");
  const [loading, setLoading] = useState(true);

  // Demo loading effect
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white dark:bg-[#050505]">
        <Loader2 className="animate-spin text-orange-600 mb-4" size={40} />
        <p className="text-zinc-500 font-bold tracking-widest uppercase text-[10px]">Configuring Workspace...</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#050505] min-h-screen pb-20 pt-28 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-10">
          <Link href="/service" className="hover:text-orange-600 transition-colors">Services</Link> 
          <ChevronRight size={12} className="text-zinc-600" /> 
          <span>{demoService.category}</span> 
          <ChevronRight size={12} className="text-zinc-600" /> 
          <span className="text-orange-600">ID: {id}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Side: Content */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Header Section */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className="px-4 py-1.5 bg-orange-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest">
                  {demoService.category}
                </span>
                <div className="flex items-center gap-1.5 text-yellow-500 font-bold text-sm bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-lg">
                  <Star size={14} fill="currentColor" /> {demoService.rating}
                  <span className="text-zinc-500 font-medium text-xs">({demoService.reviews} Reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-7xl font-black dark:text-white leading-[1.1] tracking-tighter uppercase">
                {demoService.title}
              </h1>
            </motion.div>

            {/* Premium Video/Cover Section */}
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 group shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
              <img src={demoService.cover} alt="Service" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              
              <div className="absolute bottom-8 left-8 z-20 flex items-center gap-5">
                <button className="w-20 h-20 bg-orange-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-all">
                  <Play fill="currentColor" size={28} className="ml-1" />
                </button>
                <div className="text-white">
                  <p className="font-black text-xl tracking-tight uppercase">Service Walkthrough</p>
                  <p className="text-[10px] font-bold tracking-[0.2em] opacity-60">LEARN OUR PROCESS • 2:45</p>
                </div>
              </div>
            </motion.div>

            {/* Description & Grid Features */}
            <div className="space-y-10">
              <div className="space-y-4">
                <h3 className="text-xs font-black text-orange-600 uppercase tracking-[0.3em]">The Objective</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xl leading-relaxed font-medium">
                  {demoService.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demoService.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-4 p-6 bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-zinc-100 dark:border-zinc-800 hover:border-orange-600/30 transition-all group">
                    <div className="p-2 bg-orange-600/10 rounded-xl group-hover:bg-orange-600 transition-colors">
                      <CheckCircle2 size={18} className="text-orange-600 group-hover:text-white" />
                    </div>
                    <span className="font-bold text-sm dark:text-zinc-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Sticky Checkout */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-8">
              
              {/* Pricing Card */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-10 bg-zinc-950 text-white rounded-[3rem] shadow-2xl border border-zinc-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 blur-[80px]" />
                
                <div className="flex gap-2 mb-10 bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800">
                  {['Basic', 'Pro', 'Enterprise'].map(plan => (
                    <button 
                      key={plan} 
                      onClick={() => setSelectedPlan(plan)} 
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedPlan === plan ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      {plan}
                    </button>
                  ))}
                </div>

                <div className="space-y-6 mb-12">
                  <div className="flex items-baseline gap-2">
                    <span className="text-7xl font-black tracking-tighter">${demoService.price[selectedPlan]}</span>
                    <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">/ Project</span>
                  </div>
                  <p className="text-zinc-400 text-xs font-bold leading-relaxed tracking-wide">
                    Comprehensive solution for {selectedPlan.toLowerCase()} requirements with high-end architecture.
                  </p>
                  <ul className="space-y-4 pt-4 border-t border-zinc-800/50">
                    <li className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest opacity-70">
                      <Clock size={16} className="text-orange-600" /> 7-14 Days Express Delivery
                    </li>
                    <li className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest opacity-70">
                      <Award size={16} className="text-orange-600" /> Full Commercial Rights
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <button className="w-full py-5 bg-orange-600 hover:bg-orange-700 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-orange-600/20">
                    <CreditCard size={18} /> Initialize Project
                  </button>
                  <button className="w-full py-5 bg-transparent border border-zinc-800 hover:bg-zinc-800 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all">
                    Request Custom Quote
                  </button>
                </div>
              </motion.div>

              {/* Quick Contact / Related */}
              <div className="p-8 bg-zinc-50 dark:bg-zinc-900/40 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800">
                <h4 className="font-black text-xs text-zinc-400 uppercase tracking-[0.3em] mb-6">Cross-Sell Services</h4>
                <div className="space-y-4">
                  {demoService.related.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white dark:bg-black/40 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-orange-600 transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-xl group-hover:scale-110 transition-transform">
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-[10px] font-black dark:text-white uppercase leading-tight tracking-tight">{item.title}</p>
                          <p className="text-[10px] text-orange-600 font-bold mt-1 uppercase">FROM {item.price}</p>
                        </div>
                      </div>
                      <ArrowRight size={14} className="text-zinc-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}