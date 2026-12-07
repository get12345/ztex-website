"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 origin-left z-[9999] shadow-[0_1px_10px_rgba(245,158,11,0.5)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}
