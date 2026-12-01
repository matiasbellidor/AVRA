"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

// Motion for React with the small feature bundle; reducedMotion="user" drops
// transforms for people who ask the OS to reduce motion.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
