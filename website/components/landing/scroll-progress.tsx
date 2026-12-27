'use client';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    damping: 28,
    mass: 0.3,
    stiffness: 140,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="from-voltage-violet via-magenta-spark to-amber-pulse fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r"
    />
  );
}
