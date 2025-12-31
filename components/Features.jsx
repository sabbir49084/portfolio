"use client";
import { motion } from "framer-motion";
import { Code, Globe, Shield } from "lucide-react";

export default function Features() {
  const items = [
    { icon: <Code size={40} />, title: "Software Dev", desc: "Building robust applications." },
    { icon: <Globe size={40} />, title: "Digital Marketing", desc: "Scaling brands globally." },
    { icon: <Shield size={40} />, title: "Ethical Hacking", desc: "Securing your digital assets." }
  ];

  return (
    <section className="container mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
      {items.map((item, idx) => (
        <motion.div 
          key={idx}
          whileHover={{ y: -10 }}
          className="p-10 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-orange-600 transition-all group"
        >
          <div className="text-orange-600 mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
          <h3 className="text-2xl font-bold mb-4 text-black dark:text-white">{item.title}</h3>
          <p className="text-zinc-500">{item.desc}</p>
        </motion.div>
      ))}
    </section>
  );
}