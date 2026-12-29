"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { STARTUP_SHOWCASE, StartupFounderInfo } from "@/lib/db/mockData";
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
  UserCheck,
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
  AI_DATA_SCIENCE: "AI & Digital Technologies",
  SUSTAINABLE_INFRASTRUCTURE: "Env & Sustainable Infra",
};

const CATEGORY_KEYS = [
  "ALL",
  "AI_DATA_SCIENCE",
  "RENEWABLE_ENERGY_CLEAN_TECH",
  "ADVANCED_MANUFACTURING",
  "ELECTRONICS_IOT_SMART",
  "SUSTAINABLE_INFRASTRUCTURE",
];

function getFounderProfiles(st: any): StartupFounderInfo[] {
  if (Array.isArray(st?.founderProfiles) && st.founderProfiles.length > 0) {
    return st.founderProfiles;
  }
  return [];
}

export default function StartupPortfolio() {
  const { content } = useSiteContent();

  const startups = useMemo(
    () =>
      content?.startups !== undefined && Array.isArray(content.startups) && content.startups.length > 0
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

  const isSingleFeatured = filtered.length === 1;

  return (
    <section
      id="startups"
      className="py-12 sm:py-16 lg:py-20 bg-slate-50 relative overflow-hidden"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-10">
        {/* Clean Editorial Header */}
        <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-display tracking-tight leading-[1.1]">
              Incubated Startup Directory
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              Official venture directory showcasing startups incubated and supported at MASTeR Incubation Foundation, MAMCET Siruganur.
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

        {/* Streamlined Search & Sector Filter Bar */}
        <FadeUp delay={0.05} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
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

            <div className="text-xs font-semibold text-slate-500 shrink-0 tabular-nums">
              Showing <span className="text-slate-900 font-bold">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "venture" : "ventures"}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {CATEGORY_KEYS.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#0f2c59] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/70"
                  }`}
                >
                  {CATEGORY_NAMES[cat]}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Empty State vs Venture Showcase */}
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
          <div
            className={
              isSingleFeatured
                ? "max-w-4xl mx-auto"
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
            }
          >
            {filtered.map((st: any) => {
              const slug = st.slug || st.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              const categoryLabel = CATEGORY_NAMES[st.category] || st.category?.replace(/_/g, " ");
              const founderProfiles = getFounderProfiles(st);

              return (
                <XYZCard key={st.id} depth={6}>
                  <div className="relative rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-[#0f2c59]/35 transition-all duration-300 group flex flex-col justify-between h-full">
                    <div className="p-6 sm:p-8 space-y-6">
                      {/* Venture Identity Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                        <div
                          onClick={() => setQuickViewStartup(st)}
                          className="w-20 h-20 rounded-2xl bg-white border border-slate-200 p-2.5 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                        >
                          {st.logo ? (
                            <img
                              src={st.logo}
                              alt={`${st.name} logo`}
                              className="max-h-full max-w-full object-contain"
                            />
                          ) : (
                            <Rocket className="w-8 h-8 text-[#0f2c59]" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#772b38]">
                            {categoryLabel}
                          </div>
                          <h2
                            onClick={() => setQuickViewStartup(st)}
                            className="text-xl sm:text-2xl font-black text-slate-900 font-display tracking-tight leading-snug cursor-pointer group-hover:text-[#0f2c59] transition-colors"
                          >
                            {st.name}
                          </h2>
                          {st.impactMetric && (
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                              <TrendingUp className="w-3.5 h-3.5 text-[#0f2c59] shrink-0" />
                              <span>{st.impactMetric}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Venture Summary */}
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[65ch]">
                        {st.oneLiner}
                      </p>

                      {/* Explicit Founders & Contact Cards */}
                      {founderProfiles.length > 0 ? (
                        <div className="space-y-2.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Founders
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {founderProfiles.map((f) => (
                              <div
                                key={f.name}
                                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-900 truncate">
                                    <UserCheck className="w-3.5 h-3.5 text-[#772b38] shrink-0" />
                                    <span className="truncate">{f.name}</span>
                                  </div>
                                  {f.role && (
                                    <div className="text-[11px] font-medium text-slate-500 pl-5">
                                      {f.role}
                                    </div>
                                  )}
                                </div>

                                <a
                                  href={`tel:${f.phone.replace(/\s+/g, "")}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#0f2c59]/40 text-xs font-semibold text-[#0f2c59] shrink-0 transition-colors tabular-nums"
                                >
                                  <Phone className="w-3 h-3" />
                                  <span>{f.phone}</span>
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500 font-medium">
                          Founders: <span className="text-slate-800 font-semibold">{st.founders}</span>
                        </p>
                      )}
                    </div>

                    {/* Direct Company Contact & Profile Footer */}
                    <div className="px-6 sm:px-8 py-4 border-t border-slate-200/80 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/startups/${slug}`}
                          className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-[#0f2c59] hover:bg-[#772b38] text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap"
                        >
                          <span>View Venture Profile</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => setQuickViewStartup(st)}
                          aria-label={`Quick overview for ${st.name}`}
                          title="Quick Overview"
                          className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:border-[#0f2c59]/40 hover:text-[#0f2c59] text-slate-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {st.website && (
                          <a
                            href={st.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white border border-slate-200 hover:border-[#0f2c59]/40 text-xs font-semibold text-slate-700 hover:text-[#0f2c59] transition-colors"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>Website</span>
                          </a>
                        )}
                        {st.linkedin && (
                          <a
                            href={st.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white border border-slate-200 hover:border-[#0077b5]/50 text-xs font-semibold text-slate-700 hover:text-[#0077b5] transition-colors"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                            <span>LinkedIn</span>
                          </a>
                        )}
                        {st.email && (
                          <a
                            href={`mailto:${st.email}`}
                            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl bg-white border border-slate-200 hover:border-[#772b38]/40 text-xs font-semibold text-slate-700 hover:text-[#772b38] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>{st.email}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </XYZCard>
              );
            })}
          </div>
        )}

        {/* Venture Incubation CTA Banner */}
        <FadeUp>
          <div className="rounded-3xl bg-[#091b34] text-white p-7 sm:p-10 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight !text-white">
                Have a Prototype Ready to Scale at MAMCET?
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                Gain access to 4,000+ sq. ft. of co-working bays, engineering labs, patent filing mentorship, and StartupTN TANSEED / MSME seed grant evaluation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/facilities" prefetch={false}>
                <Button
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/25 text-xs sm:text-sm h-10 px-4 rounded-xl font-semibold cursor-pointer"
                >
                  Explore Labs
                </Button>
              </Link>
              <Link href="/apply" prefetch={false}>
                <Button className="bg-[#772b38] hover:bg-[#5e212b] text-white text-xs sm:text-sm h-10 px-5 rounded-xl font-bold shadow-md gap-1.5 cursor-pointer">
                  <span>Apply for Incubation</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Quick Overview Modal (Zero Passport Clutter) */}
      <AnimatePresence>
        {quickViewStartup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewStartup(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={quickViewStartup.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 p-2 flex items-center justify-center shrink-0">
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

              {getFounderProfiles(quickViewStartup).length > 0 ? (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Founders &amp; Direct Contacts
                  </span>
                  {getFounderProfiles(quickViewStartup).map((f) => (
                    <div
                      key={f.name}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-900">{f.name}</div>
                        {f.role && <div className="text-[11px] text-slate-500">{f.role}</div>}
                      </div>
                      <a
                        href={`tel:${f.phone.replace(/\s+/g, "")}`}
                        className="font-semibold text-[#0f2c59] hover:text-[#772b38] tabular-nums"
                      >
                        {f.phone}
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Founding Team
                  </span>
                  <span className="font-bold text-slate-900">{quickViewStartup.founders}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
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
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-[#772b38] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center gap-1.5 font-semibold transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{quickViewStartup.email}</span>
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
