"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { STARTUP_SHOWCASE } from "@/lib/db/mockData";
import {
  Search,
  Rocket,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Users,
  TrendingUp,
  X,
  Eye,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FadeUp, XYZCard } from "@/components/animations/LightAnimations";
import { useSiteContent } from "@/context/ContentContext";

const CATEGORY_NAMES: Record<string, string> = {
  ALL: "All Ventures",
  RENEWABLE_ENERGY_CLEAN_TECH: "Solar & Renewable Power",
  ADVANCED_MANUFACTURING: "Product Eng & Mfg",
  ELECTRONICS_IOT_SMART: "Smart Agriculture & IoT",
  AI_DATA_SCIENCE: "AI & Digital Tech",
  SUSTAINABLE_INFRASTRUCTURE: "Env & Sustainable Infra",
};

const CATEGORY_KEYS = [
  "ALL",
  "RENEWABLE_ENERGY_CLEAN_TECH",
  "ADVANCED_MANUFACTURING",
  "ELECTRONICS_IOT_SMART",
  "AI_DATA_SCIENCE",
  "SUSTAINABLE_INFRASTRUCTURE",
];

export default function StartupPortfolio() {
  const { content } = useSiteContent();
  const gridRef = useRef<HTMLDivElement>(null);

  const startups = useMemo(
    () =>
      content?.startups !== undefined && Array.isArray(content.startups)
        ? content.startups
        : STARTUP_SHOWCASE,
    [content?.startups]
  );

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [quickViewStartup, setQuickViewStartup] = useState<any | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return startups.filter((st: any) => {
      if (!st || !st.name) return false;
      const matchesSearch =
        !q ||
        st.name.toLowerCase().includes(q) ||
        (st.oneLiner && st.oneLiner.toLowerCase().includes(q)) ||
        (st.founders && st.founders.toLowerCase().includes(q)) ||
        (CATEGORY_NAMES[st.category] || "").toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "ALL" || st.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [startups, search, selectedCategory]);

  // Bidirectional GSAP ScrollTrigger staggered entrance & scroll-up reverse choreography
  useEffect(() => {
    if (typeof window === "undefined" || !gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-startup-card]");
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
  }, [filtered]);

  return (
    <section
      id="startups"
      className="py-12 sm:py-16 lg:py-20 bg-slate-50 relative overflow-hidden"
    >
      {/* Subtle Ambient Background Accents */}
      <div className="absolute -top-24 right-0 w-[460px] h-[460px] bg-[radial-gradient(circle,rgba(191,219,254,0.4),transparent_70%)] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-[460px] h-[460px] bg-[radial-gradient(circle,rgba(254,205,211,0.35),transparent_70%)] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-10">
        {/* Clean Editorial Header */}
        <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight leading-[1.1]">
              Incubated <span className="text-[#0f2c59]">Startup Directory</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              Discover student-led ventures, hardware prototypes, and scalable deep-tech startups supported at MASTeR Incubation Foundation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/mentors"
              className="inline-flex items-center gap-2 px-4 h-10 rounded-xl border border-slate-200 bg-white hover:border-[#0f2c59]/40 hover:text-[#0f2c59] text-xs sm:text-sm font-semibold text-slate-700 transition-colors shadow-2xs"
            >
              <Users className="w-4 h-4 text-[#772b38]" />
              <span>Our Mentors</span>
            </Link>

            <Link href="/apply">
              <Button className="bg-[#0f2c59] hover:bg-[#772b38] text-white font-semibold text-xs sm:text-sm h-10 px-5 rounded-xl shadow-sm gap-2 transition-colors cursor-pointer">
                <span>Apply for Incubation</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </FadeUp>

        {/* Streamlined Search & Animated Sector Filter Bar */}
        <FadeUp delay={0.08} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search startups by name, founder, or domain..."
                className="pl-10 pr-9 h-10 text-xs sm:text-sm bg-slate-50/80 border-slate-200 rounded-xl focus-visible:ring-[#0f2c59]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="text-xs font-semibold text-slate-500 shrink-0">
              Showing <span className="text-slate-900 font-bold">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "venture" : "ventures"}
            </div>
          </div>

          {/* Animated Sector Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {CATEGORY_KEYS.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                    isActive ? "text-white" : "text-slate-600 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="startupSectorPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0f2c59] to-[#772b38] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{CATEGORY_NAMES[cat]}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 px-6 rounded-3xl bg-white border border-dashed border-slate-300 max-w-md mx-auto shadow-2xs">
            <div className="w-12 h-12 rounded-2xl bg-[#0f2c59]/10 text-[#0f2c59] flex items-center justify-center mx-auto mb-3">
              <Rocket className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 font-display">No Startups Found</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
              No incubated ventures match your current search or sector filter.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setSelectedCategory("ALL");
              }}
              className="mt-4 text-xs h-9 px-4 rounded-xl border-slate-300 font-semibold cursor-pointer"
            >
              Show All Ventures
            </Button>
          </div>
        ) : (
          /* Unified Responsive Venture Cards Grid (Works consistently across Mobile, Tablet & Desktop) */
          <motion.div
            ref={gridRef}
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((st: any) => {
                const slug = st.slug || st.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                const categoryLabel = CATEGORY_NAMES[st.category] || st.category?.replace(/_/g, " ");

                return (
                  <motion.div
                    key={st.id}
                    data-startup-card
                    layout
                    exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                    className="h-full"
                  >
                    <XYZCard depth={8}>
                      <div className="relative rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-2xl hover:border-[#0f2c59]/40 hover:-translate-y-1.5 transition-all duration-500 ease-out group flex flex-col justify-between h-full">
                        {/* Animated Top Gradient Accent Line */}
                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0f2c59] via-[#772b38] to-[#0f2c59] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

                        <div className="p-6 space-y-4">
                          {/* Venture Identity Header */}
                          <div className="flex items-start gap-4">
                            <div
                              onClick={() => setQuickViewStartup(st)}
                              className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/90 p-2.5 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 group-hover:border-[#0f2c59]/30 transition-all duration-300 cursor-pointer"
                            >
                              {st.logo ? (
                                <img
                                  src={st.logo}
                                  alt={`${st.name} logo`}
                                  className="max-h-full max-w-full object-contain"
                                />
                              ) : (
                                <Rocket className="w-6 h-6 text-[#0f2c59]" />
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[#772b38] block truncate">
                                {categoryLabel}
                              </span>
                              <h2
                                onClick={() => setQuickViewStartup(st)}
                                className="text-lg sm:text-xl font-black text-slate-900 font-display tracking-tight leading-snug mt-0.5 truncate cursor-pointer group-hover:text-[#0f2c59] transition-colors"
                              >
                                {st.name}
                              </h2>
                              <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                                Founders: <span className="text-slate-700 font-semibold">{st.founders}</span>
                              </p>
                            </div>
                          </div>

                          {/* Venture Description */}
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {st.oneLiner}
                          </p>

                          {/* Traction & Grant Highlight */}
                          {(st.impactMetric || st.funding) && (
                            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs">
                              {st.impactMetric && (
                                <div className="flex items-center gap-2 text-slate-800 font-semibold">
                                  <TrendingUp className="w-3.5 h-3.5 text-[#772b38] shrink-0" />
                                  <span className="truncate">{st.impactMetric}</span>
                                </div>
                              )}
                              {st.funding && (
                                <div className="text-[11px] font-bold text-[#0f2c59] truncate pl-5">
                                  {st.funding}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Intuitive Direct Actions Footer */}
                        <div className="px-6 pb-6 pt-4 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <Link
                              href={`/startups/${slug}`}
                              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-xl bg-[#0f2c59] hover:bg-[#772b38] text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap"
                            >
                              <span>View Profile</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => setQuickViewStartup(st)}
                              aria-label={`Quick overview for ${st.name}`}
                              title="Quick Overview"
                              className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:border-[#0f2c59]/40 hover:text-[#0f2c59] text-slate-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Direct Contact Links */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            {st.website && (
                              <a
                                href={st.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-[#772b38]/40 text-slate-500 hover:text-[#772b38] flex items-center justify-center transition-colors"
                                aria-label={`${st.name} Website`}
                                title="Website"
                              >
                                <Globe className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {st.linkedin && (
                              <a
                                href={st.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-[#0077b5]/40 text-slate-500 hover:text-[#0077b5] flex items-center justify-center transition-colors"
                                aria-label={`${st.name} LinkedIn`}
                                title="LinkedIn"
                              >
                                <Linkedin className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {st.email && (
                              <a
                                href={`mailto:${st.email}`}
                                className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-[#0f2c59]/40 text-slate-500 hover:text-[#0f2c59] flex items-center justify-center transition-colors"
                                aria-label={`Email ${st.name}`}
                                title="Email"
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </XYZCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Executive Venture Acceleration CTA Banner */}
        <FadeUp>
          <div className="rounded-3xl bg-gradient-to-br from-[#07193b] via-[#0f2c59] to-[#173970] text-white p-7 sm:p-10 shadow-xl border border-blue-800/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight !text-white">
                Have a Prototype Ready to Scale at MAMCET?
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-normal">
                Gain access to 4,000+ sq. ft. of co-working bays, engineering labs, patent filing mentorship, and StartupTN TANSEED / MSME seed grant evaluation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/facilities">
                <Button
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/25 text-xs sm:text-sm h-10 px-4 rounded-xl font-semibold cursor-pointer"
                >
                  Explore Labs
                </Button>
              </Link>
              <Link href="/apply">
                <Button className="bg-[#772b38] hover:bg-[#5e212b] text-white text-xs sm:text-sm h-10 px-5 rounded-xl font-bold shadow-md gap-1.5 cursor-pointer">
                  <span>Apply for Incubation</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Quick Overview Modal */}
      <AnimatePresence>
        {quickViewStartup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewStartup(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={quickViewStartup.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 p-2.5 flex items-center justify-center shrink-0">
                    {quickViewStartup.logo ? (
                      <img
                        src={quickViewStartup.logo}
                        alt={quickViewStartup.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <Rocket className="w-7 h-7 text-[#0f2c59]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#772b38] block truncate">
                      {CATEGORY_NAMES[quickViewStartup.category] || quickViewStartup.category?.replace(/_/g, " ")}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 font-display leading-tight">
                      {quickViewStartup.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickViewStartup(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {quickViewStartup.oneLiner}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Founding Team
                  </span>
                  <span className="font-bold text-slate-900">{quickViewStartup.founders}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Cohort / Stage
                  </span>
                  <span className="font-bold text-[#0f2c59]">
                    {quickViewStartup.cohort || "Active Cohort"}
                  </span>
                </div>
              </div>

              {(quickViewStartup.impactMetric || quickViewStartup.funding) && (
                <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200/70 text-xs text-slate-800 space-y-1">
                  {quickViewStartup.impactMetric && (
                    <div className="flex items-start gap-2 font-semibold">
                      <TrendingUp className="w-4 h-4 text-[#772b38] shrink-0 mt-0.5" />
                      <span>{quickViewStartup.impactMetric}</span>
                    </div>
                  )}
                  {quickViewStartup.funding && (
                    <div className="pl-6 font-bold text-[#0f2c59]">{quickViewStartup.funding}</div>
                  )}
                </div>
              )}

              {/* Direct Contact Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {quickViewStartup.website && (
                  <a
                    href={quickViewStartup.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-[#0f2c59] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center gap-1.5 font-semibold transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </a>
                )}
                {quickViewStartup.linkedin && (
                  <a
                    href={quickViewStartup.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-[#0077b5] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center gap-1.5 font-semibold transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {quickViewStartup.email && (
                  <a
                    href={`mailto:${quickViewStartup.email}`}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-[#772b38] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center gap-1.5 font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                )}
                {quickViewStartup.phone && (
                  <a
                    href={`tel:${quickViewStartup.phone}`}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-600 text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center gap-1.5 font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </a>
                )}
              </div>

              <Link
                href={`/startups/${quickViewStartup.slug || quickViewStartup.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0f2c59] hover:bg-[#772b38] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>Open Full Venture Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
