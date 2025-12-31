"use client";
import Link from "next/link";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { 
  Terminal, 
  Globe, 
  Search, 
  Share2, 
  ShieldCheck, 
  Code, 
  Star, 
  CheckCircle2, 
  ArrowRight,
  Filter,
  ShoppingCart,
  MessageSquare
} from "lucide-react";

/* --- 1. Hero Section --- */
const ServiceHero = () => (
  <section className="pt-32 pb-16 text-center px-6">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-4"
    >
      <h2 className="text-orange-600 font-bold tracking-widest uppercase text-sm">Professional Solutions</h2>
      <h1 className="text-4xl md:text-6xl font-extrabold dark:text-white">Premium <span className="text-orange-600">Services</span></h1>
      <p className="text-zinc-500 dark:text-zinc-400 text-lg">
        Innovative development, strategic marketing, and rock-solid security tailored for your business growth.
      </p>
    </motion.div>
  </section>
);

/* --- Data: Services --- */
const servicesData = [
  {
    id: 1,
    category: "Development",
    title: "Software Development",
    desc: "Custom enterprise-level web and desktop applications built with modern stacks.",
    price: "$499+",
    rating: 4.9,
    reviews: 24,
    icon: <Code className="text-blue-500" />
  },
  {
    id: 2,
    category: "Hacking",
    title: "Ethical Hacking & Audit",
    desc: "Comprehensive security audits and penetration testing to keep your data safe.",
    price: "$799+",
    rating: 5.0,
    reviews: 12,
    icon: <ShieldCheck className="text-red-500" />
  },
  {
    id: 3,
    category: "Marketing",
    title: "Meta & Social Media Marketing",
    desc: "Result-driven ad campaigns on Facebook, Instagram, and LinkedIn.",
    price: "$299+",
    rating: 4.8,
    reviews: 45,
    icon: <Share2 className="text-purple-500" />
  },
  {
    id: 4,
    category: "Marketing",
    title: "Search Engine Marketing (SEM)",
    desc: "High-conversion Google Ads and Bing Ads management for instant traffic.",
    price: "$350+",
    rating: 4.7,
    reviews: 30,
    icon: <Search className="text-orange-500" />
  }
];

export default function ServicePage() {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", "Development", "Hacking", "Marketing"];

  const filteredServices = activeTab === "All" 
    ? servicesData 
    : servicesData.filter(s => s.category === activeTab);

  return (
    <div className="bg-white dark:bg-[#050505] min-h-screen pb-20 transition-colors">
      
      <ServiceHero />

      {/* 2. Category Filter */}
      <section className="flex justify-center gap-3 mb-12 px-6 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
              activeTab === cat 
              ? "bg-orange-600 border-orange-600 text-white" 
              : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-orange-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* 4. Service Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={service.id}
              className="group p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-zinc-200 dark:border-zinc-800 hover:border-orange-600 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-black flex items-center justify-center mb-6 shadow-sm">
                {service.icon}
              </div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-orange-600 uppercase tracking-tighter">{service.category}</span>
                <div className="flex items-center gap-1 text-xs text-yellow-500">
                  <Star size={12} fill="currentColor" /> {service.rating}
                </div>
              </div>
              <h3 className="text-xl font-bold dark:text-white group-hover:text-orange-600 transition-colors">{service.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-3 leading-relaxed">
                {service.desc}
              </p>
              
              <div className="mt-8 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div>
                  <p className="text-xs text-zinc-400">Starting at</p>
                  <p className="text-xl font-black text-orange-600">{service.price}</p>
                </div>
 
<Link href={`/service/${service.id}`}>
  <button className="p-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-all active:scale-95">
    <ArrowRight size={20} />
  </button>
</Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* 6. Pricing Tiers Section */}
      <section className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/20 mt-20">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold dark:text-white">Choose Your <span className="text-orange-600">Plan</span></h2>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Basic', 'Professional', 'Enterprise'].map((plan, i) => (
            <div key={i} className={`p-10 rounded-3xl border transition-all ${i === 1 ? 'bg-zinc-900 border-orange-600 scale-105 shadow-2xl text-white' : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 dark:text-white'}`}>
              <h4 className="text-lg font-bold mb-4">{plan}</h4>
              <p className="text-4xl font-black mb-6">${i === 0 ? '99' : i === 1 ? '299' : '899'}<span className="text-sm font-normal text-zinc-500">/project</span></p>
              <ul className="space-y-4 mb-10">
                {[1,2,3,4].map(li => (
                  <li key={li} className="flex items-center gap-3 text-sm opacity-80">
                    <CheckCircle2 size={16} className="text-orange-600" /> Professional Service Delivery
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${i === 1 ? 'bg-orange-600 hover:bg-orange-700' : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-600 hover:text-white'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Review Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3 space-y-6">
            <h2 className="text-3xl font-bold dark:text-white">Client <span className="text-orange-600">Feedbacks</span></h2>
            <div className="p-8 bg-orange-600 rounded-3xl text-white space-y-2">
              <h3 className="text-5xl font-black">4.9</h3>
              <div className="flex gap-1 text-yellow-300"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></div>
              <p className="pt-4 opacity-80">Based on 120+ reviews from worldwide clients.</p>
            </div>
          </div>
          
          <div className="lg:w-2/3 space-y-6">
            {[1, 2].map(r => (
              <div key={r} className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-300 dark:bg-zinc-700"></div>
                  <div>
                    <h5 className="font-bold dark:text-white">John Doe</h5>
                    <p className="text-xs text-zinc-500">CEO, Tech Innovations</p>
                  </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 italic">"MehRaj did an outstanding job with our Meta Ads. Our conversion rate increased by 40% in just two months!"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Add Review Form */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="p-10 bg-white dark:bg-zinc-900 rounded-[2.5rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800 text-center">
          <MessageSquare className="mx-auto mb-4 text-orange-600" size={40} />
          <h3 className="text-2xl font-bold dark:text-white mb-2">Leave a Review</h3>
          <p className="text-zinc-500 mb-8">Your feedback helps me improve my services.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" className="p-4 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 outline-none focus:border-orange-600 transition-all dark:text-white" />
            <input type="email" placeholder="Email Address" className="p-4 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 outline-none focus:border-orange-600 transition-all dark:text-white" />
            <textarea placeholder="Your Experience..." className="md:col-span-2 p-4 h-32 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 outline-none focus:border-orange-600 transition-all dark:text-white"></textarea>
          </div>
          <button className="mt-6 px-10 py-4 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-all">Submit Review</button>
        </div>
      </section>

    </div>
  );
}