"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { ElementType } from "react";

interface HeadingProps extends HTMLMotionProps<"h1"> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export function Heading({
  level = 1,
  children,
  className,
  animate = true,
  ...props
}: HeadingProps) {
  // Definimos dinámicamente la etiqueta (h1, h2, etc.)
    const Tag = `h${level}` as ElementType;
  // Estilos base para Veritus Studio (Tipografía fuerte y tracking cerrado)
  const baseStyles = "font-extrabold tracking-tighter text-slate-900 dark:text-white leading-tight";
  
  const sizes = {
    1: "text-5xl md:text-7xl",
    2: "text-4xl md:text-5xl",
    3: "text-3xl md:text-4xl",
    4: "text-2xl md:text-3xl",
    5: "text-xl md:text-2xl",
    6: "text-lg md:text-xl",
  };

  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  } : {};

  return (
    // @ts-ignore - motion tiene un issue conocido con tags dinámicos en TS, pero funciona perfecto
    <motion.div {...animationProps}>
      <Tag className={cn(baseStyles, sizes[level], className)} {...props}>
        {children}
      </Tag>
    </motion.div>
  );
}
