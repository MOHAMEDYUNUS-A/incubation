"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface AnimationProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// Global Lightweight Scroll Progress Indicator (GPU accelerated transforms scaleX)
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.002,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#772b38] via-[#0f2c59] to-[#ff8097] origin-left z-[9999] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

// 1. Left-to-Right Reveal Animation
export function RevealLeft({ children, className = "", delay = 0 }: AnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.38, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 2. Right-to-Left Reveal Animation
export function RevealRight({ children, className = "", delay = 0 }: AnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.38, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 3. Zoom-In Lightweight Animation
export function ZoomIn({ children, className = "", delay = 0 }: AnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 4. Zoom-Out Lightweight Animation
export function ZoomOut({ children, className = "", delay = 0 }: AnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 5. Clean Fade-In Animation
export function FadeIn({ children, className = "", delay = 0 }: AnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 6. Fade-Up Animation
export function FadeUp({
  children,
  className = "",
  delay = 0,
  distance = 18,
}: AnimationProps & { distance?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.38, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 7. ScrollTiltIn Animation
export function ScrollTiltIn({
  children,
  className = "",
  delay = 0,
}: AnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 8. StaggerContainer & StaggerItem
export function StaggerContainer({
  children,
  className = "",
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  y = 18,
  x = 0,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  x?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, x, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Aliases for Convenience
export const ScrollFadeUp = FadeUp;
export const ScrollRevealLeft = RevealLeft;
export const ScrollRevealRight = RevealRight;
export const ScrollZoomIn = ZoomIn;
export const RevealUp = FadeUp;

// 9. Zero-JS Overhead Pure CSS Hover Lift Card
export function XYZCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  depth?: number;
}) {
  return (
    <div
      className={`w-full transition-transform duration-300 ease-out hover:-translate-y-1 active:scale-[0.99] ${className}`}
    >
      {children}
    </div>
  );
}

export const InteractiveCard = XYZCard;
