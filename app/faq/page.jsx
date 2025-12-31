"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { 
  Plus, Minus, HelpCircle, MessageSquare, 
  Search, ChevronRight, Zap, ShieldCheck, 
  Code, Megaphone 
} from "lucide-react";

// ১. FAQ ডাটা ক্যাটাগরি অনুযায়ী
const faqData = [
  {
    category: "General",
    questions: [
      { q: "How do we start a project?", a: "We begin with a strategic discovery call to understand your goals, followed by a detailed roadmap and architecture design." },
      { q: "What is your typical turnaround time?", a: "Depending on the complexity, most projects take 2 to 6 weeks from initial concept to final delivery." }
    ]
  },
  {
    category: "Development",
    questions: [
      { q: "Which tech stack do you use?", a: "I specialize in Next.js 15, React, Node.js, and PostgreSQL for building scalable full-stack applications." },
      { q: "Do you provide post-launch support?", a: "Yes, I offer maintenance packages to ensure your application stays updated and secure." }
    ]
  },
  {
    category: "Security",
    questions: [
      { q: "Can you perform a security audit?", a: "Absolutely. I conduct deep penetration testing and vulnerability assessments for existing web infrastructures." }
    ]
  }
];

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState("General");
  const [openIndex, setOpenIndex] = useState(0);

  const currentFaqs = faqData.find(f => f.category === activeTab)?.questions || [];

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-32 pb-20 px-6 transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        
        {/* --- Hero Section --- */}
        <div className="text-center mb-20 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600/10 rounded-full border border-orange-600/20"
          >
            <HelpCircle size={14} className="text-orange-600" />
            <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Help Center</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl font-black dark:text-white leading-none tracking-tighter uppercase italic">
            Got <span className="text-zinc-300 dark:text-zinc-800 not-italic">Questions?</span>
          </h1>
          
          <p className="max-w-xl mx-auto text-zinc-500 font-bold text-xs uppercase tracking-[0.2em] leading-relaxed">
            Everything you need to know about the process, security, and project delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- Sidebar Categories --- */}
          <div className="lg:col-span-4 space-y-3">
            {faqData.map((cat) => (
              <button
                key={cat.category}
                onClick={() => { setActiveTab(cat.category); setOpenIndex(0); }}
                className={`w-full flex items-center justify-between p-6 rounded-3xl border transition-all ${
                  activeTab === cat.category 
                  ? "bg-orange-600 border-orange-600 text-white shadow-xl shadow-orange-600/20" 
                  : "bg-zinc-50 dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800 text-zinc-500 hover:border-orange-600/30"
                }`}
              >
                <span className="text-xs font-black uppercase tracking-widest">{cat.category}</span>
                <ChevronRight size={16} />
              </button>
            ))}

            <div className="p-8 bg-zinc-950 rounded-[2.5rem] mt-10 text-white space-y-6 border border-zinc-800">
              <MessageSquare className="text-orange-600" size={32} />
              <h4 className="text-xl font-black uppercase tracking-tight">Need custom help?</h4>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">
                If your question isn't listed, feel free to reach out directly.
              </p>
              <button className="w-full py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all">
                Contact Support
              </button>
            </div>
          </div>

          {/* --- Accordion Content --- */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {currentFaqs.map((faq, i) => (
                  <div 
                    key={i}
                    className={`rounded-[2rem] border transition-all overflow-hidden ${
                      openIndex === i 
                      ? "bg-white dark:bg-zinc-900 border-orange-600 shadow-2xl shadow-orange-600/5" 
                      : "bg-zinc-50 dark:bg-zinc-900/40 border-zinc-100 dark:border-zinc-800"
                    }`}
                  >
                    <button 
                      onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                      className="w-full flex items-center justify-between p-8 text-left"
                    >
                      <span className={`text-sm md:text-lg font-black uppercase tracking-tight ${openIndex === i ? 'text-orange-600' : 'dark:text-white'}`}>
                        {faq.q}
                      </span>
                      <div className={`p-2 rounded-full transition-all ${openIndex === i ? 'bg-orange-600 text-white rotate-180' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'}`}>
                        {openIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {openIndex === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-8 pb-8"
                        >
                          <div className="h-[1px] w-full bg-zinc-100 dark:bg-zinc-800 mb-6" />
                          <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}