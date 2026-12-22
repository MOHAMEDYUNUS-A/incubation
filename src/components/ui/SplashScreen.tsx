"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";

interface SplashScreenProps {
  onZoomStart?: () => void;
  onComplete?: () => void;
}

const SPLASH_SESSION_KEY = "mif_splash_viewed";

export default function SplashScreen({ onZoomStart, onComplete }: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"loading" | "zooming" | "complete">("loading");
  const zoomTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phaseRef = useRef<"loading" | "zooming" | "complete">("loading");

  const unlockScroll = useCallback(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }, []);

  const finishImmediately = useCallback(() => {
    phaseRef.current = "complete";
    setPhase("complete");
    unlockScroll();
    onComplete?.();
  }, [onComplete, unlockScroll]);

  const startZoom = useCallback(() => {
    if (phaseRef.current !== "loading") return;
    phaseRef.current = "zooming";
    setPhase("zooming");

    try {
      sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }

    onZoomStart?.();

    const zoomDuration = prefersReducedMotion ? 180 : 380;
    zoomTimerRef.current = setTimeout(() => {
      phaseRef.current = "complete";
      setPhase("complete");
      unlockScroll();
      onComplete?.();
    }, zoomDuration);
  }, [prefersReducedMotion, onZoomStart, onComplete, unlockScroll]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const shouldSkipParam = params.get("skip_splash") === "true";

    let alreadyViewed = false;
    try {
      alreadyViewed = sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";
    } catch {
      alreadyViewed = false;
    }

    if (shouldSkipParam || alreadyViewed) {
      finishImmediately();
      return;
    }

    document.body.style.overflow = "hidden";

    const conn = (navigator as unknown as { connection?: { effectiveType?: string } }).connection;
    const isSlow = conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g";
    const holdDuration = prefersReducedMotion ? 220 : isSlow ? 420 : 620;

    holdTimerRef.current = setTimeout(() => {
      startZoom();
    }, holdDuration);

    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (zoomTimerRef.current) clearTimeout(zoomTimerRef.current);
      unlockScroll();
    };
  }, [prefersReducedMotion, finishImmediately, startZoom, unlockScroll]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startZoom();
      }
    },
    [startZoom]
  );

  if (phase === "complete") return null;

  const isZooming = phase === "zooming";

  return (
    <AnimatePresence>
      <motion.div
        key="mif-splash-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="MASTeR Incubation Foundation Loading Screen"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={startZoom}
        initial={{ opacity: 1 }}
        animate={isZooming ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.18 : 0.38, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: "opacity" }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f8fafc] overflow-hidden select-none outline-none cursor-pointer"
      >
        {/* Subtle crisp architectural ring */}
        <div className="relative mb-6 flex items-center justify-center">
          <div className="absolute -inset-4 rounded-full border border-[#0f2c59]/10 pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              isZooming
                ? {
                  scale: prefersReducedMotion ? 1 : 1.12,
                  opacity: 0,
                  transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
                }
                : {
                  scale: 1,
                  opacity: 1,
                  transition: { duration: 0.28, ease: "easeOut" },
                }
            }
            style={{ willChange: "transform, opacity" }}
            className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white border border-slate-200/90 shadow-lg flex items-center justify-center p-3.5"
          >
            <Image
              src="/logos/official-mif-logo.png"
              alt="MASTeR Incubation Foundation Logo"
              width={96}
              height={96}
              priority
              unoptimized
              className="w-full h-full object-contain"
            />
          </motion.div>
        </div>

        {/* Title & Subtitle */}
        <div className="text-center px-6 space-y-1.5 mb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#772b38]">
            StartupTN Pre-Incubation Centre
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0f2c59] font-display">
            MASTeR Incubation Foundation
          </h2>
        </div>

        {/* Single GPU-composited progress bar (zero interval re-renders) */}
        <div className="w-44 h-1 rounded-full bg-slate-200 overflow-hidden mb-5">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center", willChange: "transform" }}
            className="w-full h-full bg-gradient-to-r from-[#0f2c59] via-[#772b38] to-[#0f2c59]"
          />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            startZoom();
          }}
          className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 hover:text-[#0f2c59] transition-colors px-3 py-1 rounded-full hover:bg-slate-200/60"
        >
          Skip Intro →
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
