"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Mail, Twitter } from "lucide-react";

/* eslint-disable react/no-unescaped-entities */

const footerLinks = [
  { name: "Home", href: "/home" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: <Github size={20} />, href: "https://github.com" },
  { icon: <Linkedin size={20} />, href: "https://linkedin.com" },
  { icon: <Twitter size={20} />, href: "https://twitter.com" },
  { icon: <Mail size={20} />, href: "mailto:your@email.com" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center text-center md:text-left">
          
          {/* Brand/Logo Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold tracking-tighter">
              PORT<span className="text-orange-600">FOLIO</span>
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto md:mx-0">
              Building modern web experiences with passion and precision. Let's create something amazing together.
            </p>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {footerLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>

          {/* Social Links Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex justify-center md:justify-end gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-orange-600 hover:text-white dark:hover:bg-orange-600 transition-all duration-300"
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>

        </div>

        <hr className="my-8 border-zinc-200 dark:border-zinc-800" />

        {/* Copyright Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-zinc-500 dark:text-zinc-500">
          <p>© {currentYear} All Rights Reserved. Designed by <span className="text-zinc-900 dark:text-zinc-100">MehRaj Uddin</span></p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span className="h-1 w-1 bg-zinc-400 rounded-full"></span>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}