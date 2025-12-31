"use client";
import React from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-white dark:bg-zinc-950 py-20 px-6 transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <div className="relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 rounded-3xl p-8 md:p-16 border border-zinc-200 dark:border-zinc-800 shadow-2xl">
          
          {/* Background Decorative Circles */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-6">
            {/* Icon/Badge */}
            <motion.div 
              whileHover={{ rotate: 15 }}
              className="bg-orange-600 p-4 rounded-2xl shadow-lg shadow-orange-600/30 text-white"
            >
              <Send size={32} />
            </motion.div>

            {/* Title & Subtitle */}
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white">
                Stay in the <span className="text-orange-600">Loop</span>
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md mx-auto text-sm md:text-base">
                Subscribe to my newsletter to get the latest updates on web development, design trends, and new projects.
              </p>
            </div>

            {/* Input Form */}
            <form className="w-full max-w-lg flex flex-col md:flex-row gap-4 pt-4">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-600 text-zinc-900 dark:text-white transition-all shadow-inner"
                required
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-full transition-all shadow-lg shadow-orange-600/30 whitespace-nowrap"
              >
                Subscribe Now
              </motion.button>
            </form>

            <p className="text-xs text-zinc-500 dark:text-zinc-500">
              No spam, I promise. You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}