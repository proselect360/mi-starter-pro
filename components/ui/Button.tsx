"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "outline" | "ghost";
  icon?: React.ReactNode;
  isLoading?: boolean;
}

export function Button({ 
  children, 
  variant = "primary", 
  icon, 
  className, 
  isLoading, 
  ...props 
}: ButtonProps) {
  
  // 1. Definimos el objeto variants (esto es lo que faltaba)
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 shadow-md",
    outline: "border-2 border-primary text-primary hover:bg-primary/5",
    ghost: "text-slate-600 hover:bg-slate-100"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 cursor-pointer",
        variants[variant], // Ahora sí encontrará la variante
        className
      )}
      {...props}
    >
      {isLoading ? (
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </motion.button>
  );
}