"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

// Definimos la interfaz FUERA de la función
interface CardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ 
  title, 
  description, 
  icon, 
  className, 
  delay = 0 
  
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      className={cn(
        "group relative p-8 rounded-3xl border border-slate-200 bg-white/50 backdrop-blur-sm shadow-sm transition-all duration-300",
        className
      )}
    >
      <div className="relative z-10">
        {icon && (
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
            {icon}
          </div>
        )}

        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-slate-500 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </motion.div>
  );
}