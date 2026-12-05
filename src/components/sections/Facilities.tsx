"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { FACILITIES_DATA, FacilityItem } from "@/lib/db/mockData";
import {
  Check,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Briefcase,
  Layers,
} from "lucide-react";
import { FadeUp, XYZCard } from "@/components/animations/LightAnimations";

const EXTRA_FACILITY_GALLERY: Record<string, string[]> = {
  f7: [
    "/images/labs/computer-lab.jpg",
    "/images/labs/computer-lab-1.jpg",
    "/images/labs/computer-lab-2.jpg",
  ],
  f8: [
    "/images/labs/it-lab.jpeg",
    "/images/labs/it-lab-1.jpeg",
    "/images/labs/it-lab-2.jpeg",
  ],
  f10: [
    "/images/labs/eee-lab.jpeg",
    "/images/labs/eee-lab-1.jpeg",
  ],
  f11: [
    "/images/labs/mechanical-lab.jpeg",
    "/images/labs/mechanical-lab-1.jpeg",
  ],
};

type FacilityFilter = "All" | "Workspace" | "Lab";

const FILTERS: { label: string; value: FacilityFilter; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: "All Workspaces & Labs", value: "All", icon: Layers },
  { label: "Workspaces", value: "Workspace", icon: Briefcase },
  { label: "Engineering Labs", value: "Lab", icon: Cpu },
];

export default function Facilities() {
  const [activeFilter, setActiveFilter] = useState<FacilityFilter>("All");
  const [imageIndexes, setImageIndexes] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<{
    facility: FacilityItem;
    images: string[];
    index: number;
  } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleFacilities =
    activeFilter === "All"
      ? FACILITIES_DATA
      : FACILITIES_DATA.filter((item) => item.category === activeFilter);

  // Bidirectional GSAP ScrollTrigger staggered entrance + scroll-up reverse choreography
  useEffect(() => {
    if (typeof window === "undefined" || !gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-facility-card]");
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          stagger: 0.085,
          ease: "power3.out",
          force3D: true,
          clearProps: "transform",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 86%",
            end: "bottom 12%",
            toggleActions: "play none none reverse",
          },
        }
      );

      ScrollTrigger.refresh();
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter]);

  const getImagesFor = (fac: FacilityItem): string[] =>
    EXTRA_FACILITY_GALLERY[fac.id] || [fac.image];

  const cycleImage = (facId: string, total: number, delta: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setImageIndexes((prev) => {
      const current = prev[facId] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [facId]: next };
    });
  };

  return (
    <section id="facilities" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
      {/* Ambient Executive Gradient Accents */}
      <div className="absolute -top-20 right-0 w-[480px] h-[480px] bg-[radial-gradient(circle,rgba(191,219,254,0.45),transparent_70%)] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-[480px] h-[480px] bg-[radial-gradient(circle,rgba(254,205,211,0.35),transparent_70%)] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        {/* Executive Header & Animated Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <FadeUp className="max-w-3xl space-y-3">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 font-display tracking-tight leading-[1.1]">
              Workspaces &amp; <span className="text-[#0f2c59]">Laboratory Facilities</span>
            </h1>
            <p className="text-sm sm:text-lg text-slate-600 font-normal leading-relaxed">
              Dedicated plug-and-play co-working bays and departmental engineering laboratories supporting startups and student innovators at MAMCET Campus.
            </p>
          </FadeUp>

          {/* Animated Category Filter Tabs */}
          <FadeUp delay={0.1} className="shrink-0">
            <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-white border border-slate-200/90 shadow-sm gap-1">
              {FILTERS.map((f) => {
                const Icon = f.icon;
                const isActive = activeFilter === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setActiveFilter(f.value)}
                    className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 cursor-pointer ${
                      isActive ? "text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="facilityFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#772b38] shadow-md"
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </FadeUp>
        </div>

        {/* Animated Responsive Grid of Workspaces & Labs */}
        <motion.div
          ref={gridRef}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleFacilities.map((fac) => {
              const images = getImagesFor(fac);
              const currentIdx = imageIndexes[fac.id] ?? 0;
              const currentSrc = images[currentIdx] || fac.image;
              const hasMultiple = images.length > 1;

              return (
                <motion.div
                  key={fac.id}
                  data-facility-card
                  layout
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                  className="h-full"
                >
                  <XYZCard depth={8}>
                    <div className="relative rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#0f2c59]/40 hover:-translate-y-1.5 transition-all duration-500 ease-out group flex flex-col justify-between h-full">
                      {/* Animated Top Gradient Accent Line */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0f2c59] via-[#772b38] to-[#0f2c59] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
                      <div>
                        {/* Interactive Photo Showcase */}
                        <div
                          onClick={() => setLightbox({ facility: fac, images, index: currentIdx })}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              setLightbox({ facility: fac, images, index: currentIdx });
                            }
                          }}
                          aria-label={`Inspect ${fac.name}`}
                          className="h-60 sm:h-64 relative overflow-hidden bg-slate-100 cursor-pointer"
                        >
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={currentSrc}
                              src={currentSrc}
                              alt={fac.name}
                              loading="lazy"
                              decoding="async"
                              initial={{ opacity: 0.3, scale: 1.03 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0.3 }}
                              transition={{ duration: 0.3 }}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </AnimatePresence>

                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                          {/* Top Category Tag & Photo Zoom */}
                          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                            <span
                              className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md shadow-xs border ${
                                fac.category === "Workspace"
                                  ? "bg-[#772b38]/90 text-white border-white/20"
                                  : "bg-white/95 text-[#0f2c59] border-white"
                              }`}
                            >
                              {fac.category}
                            </span>

                            <div className="flex items-center gap-1.5">
                              {hasMultiple && (
                                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950/70 text-white backdrop-blur-md">
                                  {currentIdx + 1} / {images.length}
                                </span>
                              )}
                              <span className="w-8 h-8 rounded-full bg-slate-950/70 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity backdrop-blur-md">
                                <Maximize2 className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>

                          {/* Multi-Photo Navigation Arrows */}
                          {hasMultiple && (
                            <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between pointer-events-none">
                              <button
                                type="button"
                                onClick={(e) => cycleImage(fac.id, images.length, -1, e)}
                                className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                                aria-label="Previous lab photo"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => cycleImage(fac.id, images.length, 1, e)}
                                className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                                aria-label="Next lab photo"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          )}

                          {/* Bottom Title & Capacity Overlay */}
                          <div className="absolute bottom-3.5 left-4 right-4 text-white">
                            <span className="text-[11px] text-[#ff8097] font-bold uppercase tracking-wider block">
                              {fac.capacity}
                            </span>
                            <h2 className="text-lg sm:text-xl font-black font-display !text-white leading-snug mt-0.5">
                              {fac.name}
                            </h2>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="p-5 sm:p-6">
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                            {fac.description}
                          </p>
                        </div>
                      </div>

                      {/* Technical Specs Footer */}
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-slate-100 bg-slate-50/60">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {fac.specs.map((sp, sIdx) => (
                            <div
                              key={sIdx}
                              className="flex items-center gap-2 text-xs text-slate-800 font-semibold"
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span className="truncate" title={sp}>
                                {sp}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </XYZCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.facility.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 p-4 sm:p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#772b38] block">
                    {lightbox.facility.category} · {lightbox.facility.capacity}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 font-display">
                    {lightbox.facility.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                  aria-label="Close Facility Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center max-h-[68vh]">
                <img
                  src={lightbox.images[lightbox.index]}
                  alt={lightbox.facility.name}
                  className="w-full max-h-[68vh] object-contain"
                />

                {lightbox.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index - 1 + prev.images.length) % prev.images.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                        )
                      }
                      className="absolute right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
                <p>{lightbox.facility.description}</p>
                {lightbox.images.length > 1 && (
                  <span className="font-mono font-bold text-[#0f2c59] shrink-0">
                    Photo {lightbox.index + 1} of {lightbox.images.length}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
