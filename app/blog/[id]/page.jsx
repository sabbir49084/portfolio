"use client";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { 
  Calendar, Clock, ArrowLeft, Share2, 
  Heart, MessageCircle, Send, User, 
  ChevronRight, Facebook, Twitter, Linkedin, 
  CheckCircle2, Bookmark, Loader2
} from "lucide-react";

// ডেমো ডাটা (এটি আপনার ব্যাকএন্ড থেকে আসবে)
const allBlogs = [
  {
    id: "1",
    category: "Development",
    title: "The Future of Full-Stack Development in 2025",
    date: "Oct 12, 2024",
    readTime: "5 min read",
    content: `Full-stack development is evolving faster than ever. With the rise of AI-driven code assistants and server-side components, developers need to adapt... <br/><br/> In 2025, we expect to see a massive shift towards distributed systems and edge computing. Frameworks like Next.js are already leading the way by providing seamless integration between client and server. <br/><br/> Security will also become a first-class citizen in the development lifecycle, not just an afterthought.`,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    author: "MehRaj",
    likes: 124,
    comments: 18
  },
  // আরও ব্লগ এখানে থাকবে...
];

export default function SingleBlogPage({ params }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;

  const [blog, setBlog] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = allBlogs.find(b => b.id === id) || allBlogs[0];
    setBlog(found);
    setLoading(false);
  }, [id]);

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center bg-white dark:bg-[#050505]">
      <Loader2 className="animate-spin text-orange-600 mb-4" size={40} />
      <p className="text-zinc-500 font-black uppercase text-[10px] tracking-widest">Fetching Content...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        
        {/* --- Top Navigation & Actions --- */}
        <div className="flex items-center justify-between mb-12">
          <Link href="/blog" className="flex items-center gap-2 text-zinc-400 hover:text-orange-600 transition-colors group">
            <div className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-full group-hover:-translate-x-1 transition-transform">
              <ArrowLeft size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Journal</span>
          </Link>

          <div className="flex items-center gap-4">
            <button className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl hover:text-orange-600 transition-all">
              <Share2 size={18} />
            </button>
            <button className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl hover:text-orange-600 transition-all">
              <Bookmark size={18} />
            </button>
          </div>
        </div>

        {/* --- Blog Header --- */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 mb-12"
        >
          <div className="flex items-center gap-3">
            <span className="px-4 py-1 bg-orange-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest">
              {blog.category}
            </span>
            <div className="h-[1px] w-12 bg-zinc-200 dark:bg-zinc-800" />
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{blog.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black dark:text-white leading-[1.1] tracking-tighter uppercase italic">
            {blog.title}
          </h1>
          <div className="flex items-center gap-4 pt-4">
            <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white font-black">M</div>
            <div>
              <p className="text-[11px] font-black dark:text-white uppercase tracking-widest">{blog.author}</p>
              <p className="text-[10px] font-bold text-zinc-500 uppercase">{blog.date}</p>
            </div>
          </div>
        </motion.header>

        {/* --- Featured Image --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-video rounded-[3rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 mb-16 shadow-2xl"
        >
          <img src={blog.image} alt="Blog Cover" className="w-full h-full object-cover" />
        </motion.div>

        {/* --- Content Area --- */}
        <article className="prose prose-zinc dark:prose-invert max-w-none mb-20">
          <div 
            className="text-zinc-600 dark:text-zinc-400 text-xl leading-[1.8] font-medium"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </article>

        {/* --- Engagement Section --- */}
        <div className="flex flex-wrap items-center justify-between gap-6 py-8 border-y border-zinc-100 dark:border-zinc-900 mb-20">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-colors ${liked ? 'text-orange-600' : 'text-zinc-400 hover:text-orange-600'}`}
            >
              <Heart size={24} fill={liked ? "currentColor" : "none"} /> {blog.likes + (liked ? 1 : 0)} Likes
            </button>
            <button className="flex items-center gap-2 text-zinc-400 hover:text-orange-600 font-black text-xs uppercase tracking-widest transition-colors">
              <MessageCircle size={24} /> {blog.comments} Comments
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Share:</span>
            <Facebook size={18} className="text-zinc-400 hover:text-orange-600 cursor-pointer" />
            <Twitter size={18} className="text-zinc-400 hover:text-orange-600 cursor-pointer" />
            <Linkedin size={18} className="text-zinc-400 hover:text-orange-600 cursor-pointer" />
          </div>
        </div>

        {/* --- Comment Section --- */}
        <section className="space-y-10 mb-32">
          <h3 className="text-2xl font-black dark:text-white uppercase tracking-tighter">Discussion</h3>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex-shrink-0" />
            <div className="flex-1 space-y-4">
              <textarea 
                placeholder="ADD TO THE CONVERSATION..." 
                className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 rounded-[1.5rem] p-6 text-sm font-bold outline-none focus:border-orange-600 transition-all dark:text-white"
                rows="4"
              ></textarea>
              <button className="px-8 py-4 bg-orange-600 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-orange-700 transition-all flex items-center gap-2 shadow-xl shadow-orange-600/20 active:scale-95">
                <Send size={14} /> Post Comment
              </button>
            </div>
          </div>
        </section>

        {/* --- Related Blogs Grid (As Requested) --- */}
        <section className="pt-20 border-t border-zinc-100 dark:border-zinc-900">
          <div className="flex items-end justify-between mb-12">
            <div className="space-y-2">
              <h2 className="text-orange-600 font-black uppercase tracking-[0.3em] text-[10px]">Continue Reading</h2>
              <h3 className="text-4xl font-black dark:text-white uppercase tracking-tighter">More Insights</h3>
            </div>
            <Link href="/blog" className="text-xs font-black uppercase tracking-widest hover:text-orange-600 transition-colors flex items-center gap-2">
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allBlogs.map((item) => (
              <Link key={item.id} href={`/blog/${item.id}`} className="group">
                <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-zinc-100 dark:border-zinc-800 mb-6 shadow-xl">
                  <img src={item.image} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[8px] font-black text-white uppercase tracking-widest">
                    {item.category}
                  </div>
                </div>
                <h4 className="text-xl font-black dark:text-white uppercase tracking-tight group-hover:text-orange-600 transition-colors leading-tight">
                  {item.title}
                </h4>
                <div className="flex items-center gap-4 mt-3 opacity-60">
                  <span className="text-[9px] font-black uppercase tracking-widest dark:text-zinc-400">{item.date}</span>
                  <div className="w-1 h-1 rounded-full bg-orange-600" />
                  <span className="text-[9px] font-black uppercase tracking-widest dark:text-zinc-400">{item.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}