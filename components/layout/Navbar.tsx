"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { StudioLogo } from "../ui/StudioLogo";
import { Button } from "../ui/Button";
import Link from "next/link";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Servicios", href: "#servicios" },
    { name: "Galería", href: "#galeria" },
    { name: "Proyectos", href: "#proyectos" },
    { name: "Contacto", href: "#contacto" },
  ];

  if (!mounted) return null;

  return (
    <>
      <nav className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-500 px-6",
        isScrolled ? "bg-white/80 backdrop-blur-xl py-3 shadow-lg" : "bg-transparent py-6"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <StudioLogo />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={cn(
                  "text-sm font-bold uppercase tracking-widest hover:text-primary transition-all",
                  isScrolled ? "text-slate-900" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Button variant={isScrolled ? "primary" : "outline"} className="rounded-full px-8">
              Escribenos
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={cn("md:hidden p-2 rounded-full", isScrolled ? "text-slate-900" : "text-white")}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[90] bg-slate-900 flex flex-col justify-center px-10 md:hidden"
          >
            <div className="space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-5xl font-black text-white hover:text-primary transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="ml-4 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="absolute bottom-10 left-10 right-10">
              <p className="text-slate-500 mb-4 uppercase tracking-[0.3em] text-xs font-bold">Proyectos Premium</p>
              <div className="h-[1px] w-full bg-white/10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};