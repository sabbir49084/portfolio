"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code, Megaphone, ShieldCheck } from "lucide-react";

// MonitorCode এর বদলে standard icons ব্যবহার করা হয়েছে যা সব ভার্সনে কাজ করবে

const services = [
  {
    title: "Digital Marketing",
    description: "Boosting your brand visibility through SEO, Social Media Strategy, and data-driven marketing campaigns.",
    icon: <Megaphone className="text-orange-600" size={40} />,
    color: "from-orange-500/20 to-transparent",
  },
  {
    title: "Software Development",
    description: "Building scalable, high-performance web and mobile applications using modern full-stack technologies.",
    icon: <Code className="text-orange-600" size={40} />,
    color: "from-orange-500/20 to-transparent",
  },
  {
    title: "Ethical Hacking",
    description: "Securing your digital assets through vulnerability assessment, penetration testing, and robust security protocols.",
    icon: <ShieldCheck className="text-orange-600" size={40} />,
    color: "from-orange-500/20 to-transparent",
  },
];

export default function Services() {
  return (
    <section className="bg-white dark:bg-black py-20 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Section */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white"
          >
            My <span className="text-orange-600">Services</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-orange-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-all hover:shadow-2xl hover:shadow-orange-600/10 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-zinc-800 flex items-center justify-center shadow-lg group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 flex items-center gap-2 text-orange-600 font-semibold cursor-pointer group/link">
                  Learn More 
                  <ArrowRight size={18} className="group-hover/link:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}