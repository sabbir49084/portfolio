"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

/* eslint-disable react/no-unescaped-entities */

import { 
  Mail, Phone, MapPin, Send, 
  Linkedin, Twitter, Github, Instagram,
  MessageSquare, Globe, ArrowUpRight, CheckCircle2
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Hero Section --- */}
        <div className="mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h2 className="text-orange-600 font-black uppercase tracking-[0.4em] text-xs">Available for Projects</h2>
            <h1 className="text-5xl md:text-8xl font-black dark:text-white leading-[0.9] tracking-tighter uppercase">
              Let's Build <br /> <span className="text-zinc-300 dark:text-zinc-800 italic">Something Epic</span>
            </h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* --- Left Side: Contact Info --- */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <p className="text-zinc-500 dark:text-zinc-400 font-bold text-lg leading-relaxed uppercase tracking-wide">
                Have a vision? I have the tools. Whether it's a complex software architecture or a global marketing campaign, let's talk.
              </p>

              <div className="space-y-6">
                <ContactInfoItem 
                  icon={<Mail className="text-orange-600" size={24} />} 
                  label="Email Me" 
                  value="hello@mehraj.com" 
                />
                <ContactInfoItem 
                  icon={<Phone className="text-orange-600" size={24} />} 
                  label="Call Me" 
                  value="+880 1234 567890" 
                />
                <ContactInfoItem 
                  icon={<MapPin className="text-orange-600" size={24} />} 
                  label="Location" 
                  value="Dhaka, Bangladesh (Remote)" 
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-10 border-t border-zinc-100 dark:border-zinc-900">
              <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-6">Digital Footprint</h4>
              <div className="flex gap-4">
                {[Linkedin, Twitter, Github, Instagram].map((Icon, i) => (
                  <motion.a 
                    key={i}
                    whileHover={{ y: -5, color: "#ea580c" }}
                    href="#" 
                    className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl text-zinc-600 dark:text-zinc-400 transition-colors"
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* --- Right Side: Contact Form --- */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 md:p-12 bg-zinc-50 dark:bg-zinc-900/40 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl relative overflow-hidden"
            >
              {/* Subtle Background Glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-600/10 blur-[100px] rounded-full" />

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="JOHN DOE" 
                      className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 text-xs font-black uppercase tracking-widest outline-none focus:border-orange-600 transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="JOHN@EXAMPLE.COM" 
                      className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 text-xs font-black uppercase tracking-widest outline-none focus:border-orange-600 transition-all dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-2">Service Required</label>
                  <select className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 text-xs font-black uppercase tracking-widest outline-none focus:border-orange-600 transition-all dark:text-white appearance-none">
                    <option>WEB DEVELOPMENT</option>
                    <option>CYBER SECURITY</option>
                    <option>MARKETING STRATEGY</option>
                    <option>UI/UX DESIGN</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-2">Project Brief</label>
                  <textarea 
                    required
                    rows="5"
                    placeholder="DESCRIBE YOUR VISION..." 
                    className="w-full bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 text-xs font-black uppercase tracking-widest outline-none focus:border-orange-600 transition-all dark:text-white"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={submitted}
                  className="w-full py-6 bg-orange-600 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95 disabled:bg-zinc-500"
                >
                  {submitted ? (
                    <>MESSAGE SENT <CheckCircle2 size={18} /></>
                  ) : (
                    <>SEND INITIAL INQUIRY <Send size={16} /></>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

        {/* --- Bottom Map/Location Section --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 h-[400px] w-full bg-zinc-100 dark:bg-zinc-900 rounded-[4rem] overflow-hidden relative grayscale dark:invert transition-all hover:grayscale-0 dark:hover:invert-0"
        >
          {/* Example Placeholder for Google Map or Image */}
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80" 
            className="w-full h-full object-cover" 
            alt="Office Location" 
          />
          <div className="absolute inset-0 bg-orange-600/10" />
          <div className="absolute bottom-10 left-10 p-6 bg-white dark:bg-black rounded-3xl border border-zinc-200 dark:border-zinc-800">
             <p className="text-[10px] font-black uppercase tracking-widest dark:text-white">Headquarters</p>
             <p className="text-[10px] font-bold text-zinc-500 uppercase mt-1">Dhaka, Bangladesh</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

// Contact Info Helper Component
const ContactInfoItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-6 group">
    <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 group-hover:border-orange-600 transition-colors">
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">{label}</p>
      <p className="text-lg font-black dark:text-white uppercase tracking-tighter">{value}</p>
    </div>
  </div>
);