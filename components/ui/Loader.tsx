"use client";

import { motion } from "framer-motion";

export function Loader() {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="h-10 w-10 border-4 border-primary/30 border-t-primary rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}