"use client";
import Link from "next/link";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Hydration error এড়াতে useEffect ব্যবহার
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Service", href: "/service" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 left-0 bg-zinc-50/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-24 flex justify-between items-center">
        
        {/* Left: Text Logo */}
        <Link href="/" className="text-3xl font-black tracking-tighter">
          <span className="text-black dark:text-white uppercase">MeH</span>
          <span className="text-orange-600 uppercase">Raj</span>
        </Link>

        {/* Center: Desktop Menu (Bigger Font) */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-lg font-semibold text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-600 transition-all hover:scale-105"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right: Theme & Download CV Button */}
        <div className="flex items-center gap-6">
          {mounted && (
            <button 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-3 rounded-full bg-zinc-200 dark:bg-zinc-900 text-orange-600 hover:ring-2 ring-orange-600/30 transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
            </button>
          )}

          {/* Download CV Button */}
          <a 
            href="/my-cv.pdf" // আপনার CV ফাইলটি public ফোল্ডারে এই নামে রাখুন
            download
            className="hidden md:flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-[0_5px_15px_rgba(234,88,12,0.3)] active:scale-95 cursor-pointer"
          >
            <Download size={18} />
            <span>Download CV</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-zinc-800 dark:text-white cursor-pointer" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute w-full bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-6 py-10 flex flex-col gap-8 shadow-2xl">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-zinc-800 dark:text-white hover:text-orange-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="/my-cv.pdf"
            className="flex items-center justify-center gap-2 bg-orange-600 text-white font-bold py-4 px-6 rounded-xl"
          >
            <Download size={20} />
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}