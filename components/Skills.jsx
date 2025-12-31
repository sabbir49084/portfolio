"use client";
import React from "react";
import { motion } from "framer-motion";

const skillsData = [
  { name: "HTML", level: "90%" },
  { name: "CSS", level: "65%" },
  { name: "JAVASCRIPT", level: "85%" },
  { name: "FIGMA", level: "75%" },
];

export default function Skills() {
  return (
    <section className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white py-20 px-6 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-orange-600">Skills</span>
        </h2>

        {/* Skills Bars Container */}
        <div className="space-y-8">
          {skillsData.map((skill, index) => (
            <div key={index} className="space-y-2">
              {/* Skill Name */}
              <p className="text-sm font-bold tracking-widest text-zinc-700 dark:text-zinc-300">
                {skill.name}
              </p>
              
              {/* Progress Bar Background */}
              <div className="w-full h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                {/* Progress Level */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="h-full bg-orange-600 rounded-full shadow-[0_0_15px_rgba(234,88,12,0.4)]"
                ></motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}