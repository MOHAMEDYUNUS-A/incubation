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
  // Render visible from SSR/frame-0 on initial landing so Hero never flashes underneath first
  const [status, setStatus] = useState<"checking" | "visible" | "exiting" | "done">("visible");
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const statusRef = useRef<"checking" | "visible" | "exiting" | "done">("visible");

  const unlockScroll = useCallback(() => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
  }, []);

  const dismissNow = useCallback(() => {
    statusRef.current = "done";
    setStatus("done");
    unlockScroll();
    onComplete?.();
  }, [onComplete, unlockScroll]);

  const startExit = useCallback(() => {
    if (statusRef.current === "exiting" || statusRef.current === "done") return;
    statusRef.current = "exiting";
    setStatus("exiting");

    try {
      sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      // Ignore storage failures in private contexts
    }

    onZoomStart?.();

    const exitDuration = prefersReducedMotion ? 160 : 340;
    exitTimerRef.current = setTimeout(() => {
      statusRef.current = "done";
      setStatus("done");
      unlockScroll();
      onComplete?.();
    }, exitDuration);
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
      dismissNow();
      return;
    }

    statusRef.current = "visible";
    setStatus("visible");
    document.body.style.overflow = "hidden";

    const conn = (navigator as unknown as { connection?: { effectiveType?: string } }).connection;
    const isSlow = conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g";
    const holdDuration = prefersReducedMotion ? 180 : isSlow ? 360 : 600;

    holdTimerRef.current = setTimeout(() => {
      startExit();
    }, holdDuration);

    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      unlockScroll();
    };
  }, [prefersReducedMotion, dismissNow, startExit, unlockScroll]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startExit();
      }
    },
    [startExit]
  );

  const showOverlay = status === "visible" || status === "exiting";

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          key="mif-splash-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="MASTeR Incubation Foundation Loading Screen"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onClick={startExit}
          initial={{ opacity: 1 }}
          animate={status === "exiting" ? { opacity: 0, scale: prefersReducedMotion ? 1 : 1.02 } : { opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.02 }}
          transition={{ duration: prefersReducedMotion ? 0.16 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: "opacity, transform" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f8fafc] overflow-hidden select-none outline-none cursor-pointer"
        >
          <div className="relative mb-6 flex items-center justify-center">
            <div className="absolute -inset-4 rounded-full border border-[#0f2c59]/10 pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={
                status === "exiting"
                  ? {
                      scale: prefersReducedMotion ? 1 : 1.08,
                      opacity: 0,
                      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    }
                  : {
                      scale: 1,
                      opacity: 1,
                      transition: { duration: 0.25, ease: "easeOut" },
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

          <div className="text-center px-6 space-y-1.5 mb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#772b38]">
              StartupTN Pre-Incubation Centre
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#0f2c59] font-display">
              MASTeR Incubation Foundation
            </h2>
          </div>

          <div className="w-44 h-1 rounded-full bg-slate-200 overflow-hidden mb-5">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.18 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left center", willChange: "transform" }}
              className="w-full h-full bg-[#0f2c59]"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              startExit();
            }}
            className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 hover:text-[#0f2c59] transition-colors px-3 py-1 rounded-full hover:bg-slate-200/60"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
