"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { currentSlug, wasSeen } from "@/lib/seen";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** A short ease-out rise as a section comes into view. Kept quick so it
 *  never sits between someone and what they're reading: under 300ms, a
 *  small distance, a capped stagger. It plays the first time through a case
 *  study only; coming back, everything is simply there. Reduced motion keeps
 *  the fade and drops the travel. */
export default function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  // Read once, at mount: a case study already seen this session stays still.
  const [seen] = useState(() => wasSeen(currentSlug()));

  if (seen) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.28, delay: Math.min(delay, 0.08), ease: [0.23, 1, 0.32, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
