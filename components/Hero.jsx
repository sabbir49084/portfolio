"use client";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Twitter } from "lucide-react";

/* eslint-disable react/no-unescaped-entities */

export default function Hero() {
  const socialIcons = [
    { icon: <Instagram size={18} />, href: "#" },
    { icon: <Twitter size={18} />, href: "#" },
    { icon: <Linkedin size={18} />, href: "#" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between container mx-auto px-6 pt-32 pb-10 overflow-hidden">
      
      {/* Left Content */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 z-10 text-center md:text-left space-y-6"
      >
        <div className="space-y-3">
          <h4 className="text-orange-600 font-bold uppercase tracking-[0.3em] text-xs">
            Hello!
          </h4>
          {/* নাম ইটালিক ছাড়া এবং ছোট ফন্ট সাইজে */}
          <h1 className="text-4xl md:text-6xl font-black leading-tight text-zinc-900 dark:text-white uppercase tracking-tighter">
            I'm <span className="text-orange-600">MehRaj Uddin</span>
          </h1>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <div className="h-[2px] w-10 bg-orange-600"></div>
            <p className="text-lg font-bold text-zinc-700 dark:text-zinc-300">
              Software Developer & Digital Marketer
            </p>
          </div>
        </div>

        <p className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg max-w-lg leading-relaxed font-medium">
          I specialize in building secure, scalable digital experiences and data-driven marketing strategies. Let's create something extraordinary together.
        </p>
        
        {/* Button & Social Icons */}
        <div className="pt-4 flex flex-col items-center md:items-start gap-8">
          <button className="bg-orange-600 hover:bg-orange-700 text-white font-black py-4 px-12 rounded-xl transition-all shadow-[0_10px_25px_rgba(255,76,1,0.3)] active:scale-95 cursor-pointer uppercase tracking-widest text-xs">
            Let's Talk
          </button>

          <div className="flex items-center gap-4">
            <span className="text-zinc-400 uppercase text-[10px] font-bold tracking-[0.2em]">Find me on:</span>
            {socialIcons.map((item, index) => (
              <a 
                key={index}
                href={item.href}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-orange-600 hover:text-white transition-all duration-300 border border-zinc-200 dark:border-zinc-800"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right Content: সার্কেলের ভেতরে আগুনের ব্যাকগ্রাউন্ড */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative flex-1 flex justify-center items-center mt-16 md:mt-0"
      >
        {/* বাহিরের হালকা গ্লো */}
        <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-orange-600 rounded-full blur-[100px] opacity-10"></div>
        
        {/* মেইন সার্কেল */}
        <div className="relative w-72 h-72 md:w-[460px] md:h-[460px] rounded-full p-2 border-4 border-zinc-200 dark:border-zinc-800 shadow-2xl">
          
          {/* সার্কেলের ভেতরের আগুনের ব্যাকগ্রাউন্ড লেয়ার */}
          <div className="absolute inset-0 rounded-full overflow-hidden">
            {/* এনিমেটেড আগুনের ইফেক্ট */}
            <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-red-600 to-yellow-500 opacity-80 animate-pulse"></div>
            {/* আগুনের চলন্ত ভাব তৈরি করতে ডাইনামিক ব্লার লেয়ার */}
            <div className="absolute -inset-4 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/40 via-transparent to-transparent blur-2xl animate-spin-slow"></div>
          </div>

          {/* প্রোফাইল ইমেজ (ছবির ব্যাকগ্রাউন্ড ছাড়া হলে আগুনের এফেক্ট ভালো ফুটবে) */}
          <div className="relative w-full h-full rounded-full overflow-hidden bg-zinc-900/20 backdrop-blur-[2px]">
            <img 
              src="/profile.png" 
              alt="MehRaj Uddin" 
              className="w-full h-full object-cover relative z-10 transition-transform duration-700 hover:scale-110"
            />
          </div>
        </div>
      </motion.div>

    </section>
  );
}