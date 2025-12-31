"use client";
import Link from "next/link";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { 
  Calendar, Clock, ArrowRight, Search, 
  ChevronRight, BookOpen, Hash, User 
} from "lucide-react";

// ১. ব্লগ ডেমো ডাটা
const blogPosts = [
  {
    id: "1",
    title: "The Future of Full-Stack Development in 2025",
    category: "Development",
    date: "Oct 12, 2024",
    readTime: "5 min read",
    excerpt: "Explore the latest trends in Next.js, AI integration, and why server components are changing the game...",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    author: "MehRaj"
  },
  {
    id: "2",
    title: "Common Security Vulnerabilities in Modern SaaS",
    category: "Hacking",
    date: "Oct 08, 2024",
    readTime: "8 min read",
    excerpt: "A deep dive into OWASP Top 10 and how to protect your cloud infrastructure from sophisticated attacks...",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    author: "MehRaj"
  },
  {
    id: "3",
    title: "Mastering Meta Ads for High ROI Campaigns",
    category: "Marketing",
    date: "Sep 28, 2024",
    readTime: "6 min read",
    excerpt: "Strategic insights on audience targeting and creative optimization that actually drives conversions...",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    author: "MehRaj"
  },
  {
    id: "4",
    title: "Designing for the Dark Side: UI/UX Tips",
    category: "Design",
    date: "Sep 15, 2024",
    readTime: "4 min read",
    excerpt: "How to create stunning dark mode interfaces that maintain accessibility and user engagement...",
    image: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?auto=format&fit=crop&w=800&q=80",
    author: "MehRaj"
  }
];

const categories = ["All", "Development", "Hacking", "Marketing", "Design"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Hero Section --- */}
        <section className="mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 max-w-4xl"
          >
            <h2 className="text-orange-600 font-black uppercase tracking-[0.4em] text-xs">Architect's Journal</h2>
            <h1 className="text-5xl md:text-8xl font-black dark:text-white leading-[0.9] tracking-tighter uppercase">
              Insights & <br /> <span className="text-zinc-300 dark:text-zinc-800">Knowledge</span>
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 font-bold text-sm md:text-lg max-w-2xl leading-relaxed uppercase tracking-wide">
              Deep dives into code, cybersecurity tactics, and digital marketing strategies to scale your business.
            </p>
          </motion.div>
        </section>

        {/* --- Category & Filter --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 border-b border-zinc-100 dark:border-zinc-900 pb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                  ? "bg-orange-600 text-white shadow-xl shadow-orange-600/20" 
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-orange-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-64 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-hover:text-orange-600 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="SEARCH ARTICLES..." 
              className="w-full bg-zinc-50 dark:bg-zinc-900 border-none rounded-2xl py-4 pl-12 pr-4 text-[10px] font-black uppercase tracking-widest focus:ring-2 focus:ring-orange-600 transition-all outline-none dark:text-white"
            />
          </div>
        </div>

        {/* --- Blog Grid --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
              >
                <Link href={`/blog/${post.id}`}>
                  <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-[9px] font-black text-white uppercase tracking-widest">
                      {post.category}
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-6 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                      <span className="flex items-center gap-2"><Calendar size={14} className="text-orange-600" /> {post.date}</span>
                      <span className="flex items-center gap-2"><Clock size={14} className="text-orange-600" /> {post.readTime}</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-black dark:text-white uppercase leading-tight tracking-tighter group-hover:text-orange-600 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-900">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-[10px] font-black text-white">
                          MR
                        </div>
                        <span className="text-[10px] font-black dark:text-zinc-300 uppercase">{post.author}</span>
                      </div>

                      <button className="flex items-center gap-2 text-orange-600 font-black text-[10px] uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform">
                        Read Article <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- Newsletter Section --- */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 p-12 md:p-20 bg-zinc-50 dark:bg-zinc-900/40 rounded-[4rem] border border-zinc-100 dark:border-zinc-800 flex flex-col items-center text-center space-y-8"
        >
          <div className="p-4 bg-orange-600/10 rounded-3xl text-orange-600">
            <BookOpen size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-black dark:text-white uppercase tracking-tighter">Subscribe to Intel</h2>
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Get monthly strategy updates directly to your inbox</p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 w-full max-w-md">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 py-4 text-[10px] font-black uppercase tracking-widest outline-none focus:border-orange-600 transition-all dark:text-white"
            />
            <button className="px-8 py-4 bg-orange-600 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95">
              Join Now
            </button>
          </div>
        </motion.section>

      </div>
    </div>
  );
}