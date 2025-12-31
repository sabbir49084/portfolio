"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section 
      id="about" 
      className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white py-20 px-6 flex flex-col items-center justify-center transition-colors duration-300"
    >
      <div className="max-w-4xl w-full text-center space-y-8">
        
        {/* Header: About Me */}
        <h2 className="text-4xl md:text-5xl font-bold">
          About <span className="text-orange-600">Me</span>
        </h2>

        {/* Profile Image with Burning/Glow Effect */}
        <div className="relative flex justify-center items-center">
          {/* Background Glow Effect - Light mode এ হালকা থাকবে, Dark mode এ উজ্জ্বল */}
          <div className="absolute w-64 h-64 md:w-80 md:h-80 bg-orange-500 rounded-full blur-[80px] opacity-20 dark:opacity-40 animate-pulse"></div>
          
          {/* The Circular Image Container */}
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-orange-500/50 shadow-[0_0_30px_rgba(234,88,12,0.3)] dark:shadow-[0_0_50px_rgba(234,88,12,0.5)]">
            <img 
              src="/profile-about.png" // আপনার ছবির সঠিক পাথটি নিশ্চিত করুন
              alt="Profile" 
              className="w-full h-full object-cover"
            />
            {/* Inner Gradient for Screen-shot Look */}
            <div className="absolute inset-0 bg-gradient-to-t from-orange-900/30 to-transparent"></div>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-4">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
            Full-stack Web Developer
          </h3>
          
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed text-base md:text-lg">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi vitae molestias non nihil natus, accusantium explicabo in inventore exercitationem soluta fugiat fuga possimus repellat ut eum laboriosam quis facilis id!
          </p>
        </div>

        {/* Button */}
        <div className="pt-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-10 rounded-full transition-all shadow-[0_5px_20px_rgba(234,88,12,0.4)]"
          >
            Hire Me
          </motion.button>
        </div>

      </div>
    </section>
  );
}