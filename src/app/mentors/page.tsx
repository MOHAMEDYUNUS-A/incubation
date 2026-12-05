"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MENTORS_LIST, MentorProfileItem } from "@/lib/db/mockData";
import {
  Search,
  ArrowRight,
  Linkedin,
  Users,
  ChevronRight,
  Filter,
  Building2,
  GraduationCap,
  Phone,
  Mail,
} from "lucide-react";
import { useSiteContent } from "@/context/ContentContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeUp, XYZCard } from "@/components/animations/LightAnimations";

const CATEGORIES = [
  "All Domains",
  "AI & Deep-Tech",
  "Hardware & IoT",
  "Incubation & Grants",
  "Seed Funding",
];

function normalizeNameKey(name: string): string {
  return name.toLowerCase().replace(/[\s.]+/g, "");
}

const CORE_TEAM_NAME_KEYS = new Set([
  "mrmsanthoshkumar",
  "msanthoshkumar",
  "mshemalathabalakrishnan",
  "drhemalathabalakrishnan",
  "hemalathabalakrishnan",
]);

interface CoreTeamMember {
  id: string;
  name: string;
  role: string;
  affiliation: string;
  bio: string;
  image: string;
  phone: string;
  email: string;
  tags: string[];
}

const CORE_TEAM_DEFAULTS: CoreTeamMember[] = [
  {
    id: "core_santhosh",
    name: "Mr. M. Santhosh Kumar",
    role: "Incubation Manager",
    affiliation: "MASTeR Incubation Foundation · StartupTN Hub",
    bio: "Drives day-to-day incubation operations, founder cohort selection, TANSEED / MSME grant applications, and strategic industry collaboration for resident ventures.",
    image: "/images/incubation/santhosh.jpeg",
    phone: "+91 9361697702",
    email: "incubationmanager@mamcet.com",
    tags: ["Grant Approvals", "Operations", "Founder Intake"],
  },
  {
    id: "core_hemalatha",
    name: "Dr. Hemalatha Balakrishnan",
    role: "Incubation Coordinator",
    affiliation: "Department of ECE, MAMCET & MIF",
    bio: "Spearheads student ideation, hardware & IoT prototyping benches, patent prior-art review, design hackathons, and interdisciplinary engineering research translation.",
    image: "/images/incubation/incubation-coordinator-hemalatha.jpeg",
    phone: "+91 6381945574",
    email: "hemalathabalakrishnan.ece@mamcet.com",
    tags: ["Student Cohorts", "Hardware Labs", "Patent Filing"],
  },
];

export default function MentorsPage() {
  const { content } = useSiteContent();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Domains");
  const [mentorsList, setMentorsList] = useState<MentorProfileItem[]>(MENTORS_LIST);
  const directoryRef = useRef<HTMLDivElement>(null);

  const coreTeamMembers = useMemo<CoreTeamMember[]>(() => {
    const contact = content?.contact || {};
    return [
      {
        ...CORE_TEAM_DEFAULTS[0],
        phone: contact.managerPhone || contact.phone || CORE_TEAM_DEFAULTS[0].phone,
        email: contact.managerEmail || contact.email || CORE_TEAM_DEFAULTS[0].email,
        name: contact.managerName || CORE_TEAM_DEFAULTS[0].name,
      },
      {
        ...CORE_TEAM_DEFAULTS[1],
        phone: contact.coordinatorPhone || CORE_TEAM_DEFAULTS[1].phone,
        email: contact.coordinatorEmail || CORE_TEAM_DEFAULTS[1].email,
        name: contact.coordinatorName || CORE_TEAM_DEFAULTS[1].name,
      },
    ];
  }, [content?.contact]);

  // Fetch dynamically added mentors from Admin Portal API while preserving leadership order
  useEffect(() => {
    async function loadDynamicMentors() {
      try {
        const res = await fetch("/api/ecosystem/mentors");
        const json = await res.json();
        if (json.success && Array.isArray(json.data?.mentors) && json.data.mentors.length > 0) {
          const dynamicMapped: MentorProfileItem[] = json.data.mentors.map((m: any) => ({
            id: m.id,
            name: m.name,
            qualifications: m.qualifications || undefined,
            role: m.designation,
            organization: m.organization,
            category: m.areasOfExpertise?.[0] || "Incubation & Grants",
            expertise: Array.isArray(m.areasOfExpertise) ? m.areasOfExpertise : [],
            bio: m.bio || "Empaneled mentor at MASTeR Incubation Foundation.",
            linkedIn: m.linkedInUrl || "https://in.linkedin.com/in/master-incubation-foundation-02301b446",
            image: m.avatarUrl || "/logos/official-mif-logo.png",
          }));

          const seen = new Set<string>();
          const combined = [...MENTORS_LIST, ...dynamicMapped].filter((item) => {
            const key = normalizeNameKey(item.name);
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          });

          setMentorsList(combined);
        }
      } catch (err) {
        console.error("Failed to load mentors:", err);
      }
    }

    loadDynamicMentors();
  }, []);

  const filteredMentors = useMemo(() => {
    return mentorsList.filter((mentor) => {
      if (
        mentor.id === "m_santhosh" ||
        mentor.id === "m_hemalatha" ||
        CORE_TEAM_NAME_KEYS.has(normalizeNameKey(mentor.name))
      ) {
        return false;
      }

      const q = searchTerm.toLowerCase();
      const matchesSearch =
        q === "" ||
        mentor.name.toLowerCase().includes(q) ||
        (mentor.qualifications || "").toLowerCase().includes(q) ||
        mentor.role.toLowerCase().includes(q) ||
        mentor.organization.toLowerCase().includes(q) ||
        mentor.expertise.some((e) => e.toLowerCase().includes(q)) ||
        mentor.bio.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "All Domains" ||
        mentor.category === selectedCategory ||
        mentor.expertise.some((e) => e.toLowerCase().includes(selectedCategory.toLowerCase()));

      return matchesSearch && matchesCategory;
    });
  }, [mentorsList, searchTerm, selectedCategory]);

  // Bidirectional GSAP ScrollTrigger alternating Left-to-Right & Right-to-Left animations (reverses on scroll up)
  useEffect(() => {
    if (typeof window === "undefined" || !directoryRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-mentor-row]");
      rows.forEach((row) => {
        const leftPanel = row.querySelector<HTMLElement>('[data-mentor-panel="left"]');
        const rightPanel = row.querySelector<HTMLElement>('[data-mentor-panel="right"]');

        if (leftPanel) {
          gsap.fromTo(
            leftPanel,
            { opacity: 0, x: -72, y: 16 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.68,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 86%",
                end: "bottom 15%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (rightPanel) {
          gsap.fromTo(
            rightPanel,
            { opacity: 0, x: 72, y: 16 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.68,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 86%",
                end: "bottom 15%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, directoryRef);

    return () => ctx.revert();
  }, [filteredMentors, coreTeamMembers]);

  return (
    <div ref={directoryRef} className="pt-24 pb-20 min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden">
      {/* =========================================================================
          HERO & MASTHEAD SECTION
         ========================================================================= */}
      <section className="relative py-14 sm:py-18 overflow-hidden bg-gradient-to-b from-white via-slate-50/80 to-slate-50 border-b border-slate-200/80">
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#772b38]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
            <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/startups" className="hover:text-slate-900 transition-colors">Startups</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#772b38] font-semibold">Our Mentors</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-display tracking-tight leading-tight">
              Leadership Council &amp;{" "}
              <span className="text-[#772b38]">Startup Mentors</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed font-normal">
              Guided by institutional patrons, academic directors, and domain advisors steering student innovators and early-stage ventures from ideation to seed funding at MAMCET Campus.
            </p>
          </div>

          {/* Impact Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-200/80">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">24+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Empaneled Mentors</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-[#772b38] font-display">100+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">1-on-1 Clinic Hours</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">₹15L</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">MSME &amp; TANSEED Support</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl sm:text-3xl font-black text-blue-700 font-display">8+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Bilateral Industry MoUs</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SEARCH & FILTER CONTROLS
         ========================================================================= */}
      <section className="py-6 bg-white border-b border-slate-200/80 sticky top-[72px] z-30 shadow-xs backdrop-blur-md bg-white/95">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                placeholder="Search mentors by name, designation, or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 text-sm bg-slate-50 border-slate-200 focus:bg-white rounded-xl h-11"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden sm:inline" />
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#772b38] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ALTERNATING LEFT / RIGHT EXECUTIVE MENTORS SHOWCASE (GSAP BIDIRECTIONAL)
         ========================================================================= */}
      <section className="py-14 sm:py-20">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          {filteredMentors.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-900">No mentors found</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                No mentor matches your current search or category filter. Try clearing filters to view all advisors.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Domains");
                }}
                className="mt-4 rounded-xl text-xs"
              >
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-12 sm:space-y-16">
              {filteredMentors.map((mentor, idx) => {
                // Row 0, 2, 4... -> Portrait Left (L->R), Content Right (R->L)
                // Row 1, 3, 5... -> Content Left (L->R), Portrait Right (R->L)
                const isPhotoLeft = idx % 2 === 0;
                const portraitPanelSide = isPhotoLeft ? "left" : "right";
                const contentPanelSide = isPhotoLeft ? "right" : "left";

                return (
                  <div
                    key={mentor.id}
                    data-mentor-row
                    className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
                  >
                    {/* Portrait Column */}
                    <div
                      data-mentor-panel={portraitPanelSide}
                      className={`lg:col-span-5 ${isPhotoLeft ? "lg:order-1" : "lg:order-2"}`}
                    >
                      <XYZCard depth={10}>
                        <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200/90 bg-white shadow-xl group">
                          <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-slate-100">
                            <img
                              src={mentor.image}
                              alt={mentor.name}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "/logos/official-mif-logo.png";
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

                            {/* Top Index & Availability Badges */}
                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                              <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#0f2c59] text-[11px] font-black font-mono shadow-xs border border-white">
                                #{String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-400/40 text-[10.5px] font-bold">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Available for Clinics
                              </span>
                            </div>

                            {/* Bottom Name & Role Overlay */}
                            <div className="absolute bottom-4 left-5 right-5 text-white z-10">
                              <span className="px-2.5 py-0.5 rounded-full bg-[#772b38] text-white text-[10px] font-bold uppercase tracking-wider inline-block mb-1.5 border border-white/20">
                                {mentor.role}
                              </span>
                              <h2 className="text-xl sm:text-2xl font-black font-display !text-white leading-tight drop-shadow-md">
                                {mentor.name}
                              </h2>
                            </div>
                          </div>
                        </div>
                      </XYZCard>
                    </div>

                    {/* Details / Dossier Column */}
                    <div
                      data-mentor-panel={contentPanelSide}
                      className={`lg:col-span-7 ${isPhotoLeft ? "lg:order-2" : "lg:order-1"}`}
                    >
                      <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl hover:border-[#772b38]/35 transition-all duration-300 space-y-5">
                        {/* Header & Qualifications */}
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#772b38]">
                              <Building2 className="w-3.5 h-3.5" />
                              <span>{mentor.organization}</span>
                            </span>
                            {mentor.category && (
                              <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#0f2c59]/10 text-[#0f2c59] border border-[#0f2c59]/15">
                                {mentor.category}
                              </span>
                            )}
                          </div>

                          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display tracking-tight">
                            {mentor.name}
                          </h3>

                          {mentor.qualifications && (
                            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f2c59] bg-blue-50/80 border border-blue-200/80 px-3 py-1 rounded-xl">
                              <GraduationCap className="w-4 h-4 text-[#772b38] shrink-0" />
                              <span>{mentor.qualifications}</span>
                            </div>
                          )}

                          <div className="text-sm sm:text-base font-extrabold text-[#772b38]">
                            {mentor.role} · {mentor.organization}
                          </div>
                        </div>

                        {/* Bio */}
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                          {mentor.bio}
                        </p>

                        {/* Core Expertise */}
                        <div className="pt-4 border-t border-slate-100 space-y-2.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Core Advisory Expertise
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {mentor.expertise.map((exp, sIdx) => (
                              <span
                                key={sIdx}
                                className="text-xs px-3 py-1 rounded-full bg-slate-50 text-slate-700 border border-slate-200 font-semibold"
                              >
                                {exp}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <Link
                            href={`/contact?subject=Mentorship+Consultation+with+${encodeURIComponent(mentor.name)}`}
                          >
                            <Button
                              size="lg"
                              className="bg-[#0f2c59] hover:bg-[#772b38] text-white rounded-xl text-xs sm:text-sm font-bold h-11 px-6 transition-colors shadow-sm cursor-pointer gap-2"
                            >
                              <span>Request Mentorship Clinic</span>
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>

                          {mentor.linkedIn && (
                            <a
                              href={mentor.linkedIn}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-11 px-4 rounded-xl border border-slate-200 inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-[#0077b5] hover:border-[#0077b5]/30 hover:bg-blue-50/50 transition-colors"
                              title="LinkedIn Profile"
                            >
                              <Linkedin className="w-4 h-4" />
                              <span>LinkedIn</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          MIF MENTORSHIP FRAMEWORK (4 STRUCTURED PILLARS)
         ========================================================================= */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <FadeUp className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              How MIF Mentorship Accelerates Ventures
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 font-normal">
              A structured four-pillar advisory cadence engineered to transition lab proofs-of-concept into commercially viable technology ventures.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-[#772b38] border border-rose-200/80 flex items-center justify-center font-bold text-sm mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-2">
                Bi-Weekly Venture Diagnostics
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                1-on-1 problem-solution fit analysis, unit economics modeling, customer discovery interviews, and founder milestone tracking.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 border border-blue-200/80 flex items-center justify-center font-bold text-sm mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-2">
                Hardware &amp; Maker Labs Review
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Rapid prototyping guidance, multi-layer PCB layout inspection, 3D printing tolerances, and embedded IoT firmware optimization.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200/80 flex items-center justify-center font-bold text-sm mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-2">
                Grant Proposal Clinics
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Line-by-line review of grant dossiers for StartupTN TANSEED (₹10L-₹15L) and MSME Idea Hackathon (₹15L) seed funding.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center font-bold text-sm mb-4">
                04
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-2">
                Investor Term Sheet Arena
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Mock pitching rounds, cap-table advisory, valuation structuring, and warm introductions to regional angel investor syndicates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          JOIN AS A MENTOR CTA BANNER
         ========================================================================= */}
      <section className="py-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-[#1a0e12] to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#772b38]/40 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-display tracking-tight leading-tight !text-white">
                Are You an Industry Leader or Serial Entrepreneur?
              </h2>

              <p className="text-sm sm:text-base !text-slate-200 mt-3 font-normal leading-relaxed">
                Join the MASTeR Incubation Foundation advisory council. Share your technical wisdom,
                review student prototypes, and mentor high-potential ventures across Central Tamil Nadu.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <Link href="/contact?subject=Mentor+Empanelment+Application">
                  <Button
                    size="lg"
                    className="bg-[#772b38] hover:bg-[#5e212b] text-white font-semibold rounded-2xl h-11 px-6 text-xs sm:text-sm shadow-lg shadow-[#772b38]/30 border border-[#772b38] cursor-pointer"
                  >
                    <span>Apply to Join as a Mentor</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/startups">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-2xl h-11 px-6 text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <span>Browse Incubated Startups</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          OUR CORE TEAM (ALTERNATING LEFT / RIGHT WITH GSAP BIDIRECTIONAL ANIMATION)
         ========================================================================= */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#772b38]/10 text-[#772b38] border border-[#772b38]/20 text-xs font-bold uppercase tracking-wider mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>Incubation Operations &amp; Execution</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-display tracking-tight">
              Our Core <span className="text-[#772b38]">Team</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal leading-relaxed">
              Dedicated incubation management and technical coordination personnel guiding cohorts from intake and prototyping to grant execution.
            </p>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {coreTeamMembers.map((member, idx) => {
              const isPhotoLeft = idx % 2 === 0;
              const portraitPanelSide = isPhotoLeft ? "left" : "right";
              const contentPanelSide = isPhotoLeft ? "right" : "left";

              return (
                <div
                  key={member.id}
                  data-mentor-row
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
                >
                  {/* Portrait Column */}
                  <div
                    data-mentor-panel={portraitPanelSide}
                    className={`lg:col-span-5 ${isPhotoLeft ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <XYZCard depth={10}>
                      <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200/90 bg-white shadow-xl group">
                        <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-slate-100">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/logos/official-mif-logo.png";
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />

                          {/* Top Index & Availability Badges */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#0f2c59] text-[11px] font-black font-mono shadow-xs border border-white">
                              CORE #{String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-400/40 text-[10.5px] font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Core Operations
                            </span>
                          </div>

                          {/* Bottom Name & Role Overlay */}
                          <div className="absolute bottom-4 left-5 right-5 text-white z-10">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#772b38] text-white text-[10px] font-bold uppercase tracking-wider inline-block mb-1.5 border border-white/20">
                              {member.role}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black font-display !text-white leading-tight drop-shadow-md">
                              {member.name}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </XYZCard>
                  </div>

                  {/* Details / Dossier Column */}
                  <div
                    data-mentor-panel={contentPanelSide}
                    className={`lg:col-span-7 ${isPhotoLeft ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl hover:border-[#772b38]/35 transition-all duration-300 space-y-5">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#772b38]">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{member.affiliation}</span>
                          </span>
                          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-[#0f2c59]/10 text-[#0f2c59] border border-[#0f2c59]/15">
                            Core Team
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-display tracking-tight">
                          {member.name}
                        </h3>

                        <div className="text-sm sm:text-base font-extrabold text-[#772b38]">
                          {member.role} · {member.affiliation}
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                        {member.bio}
                      </p>

                      {/* Direct Contact Channels */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <a
                          href={`tel:${member.phone.replace(/\s+/g, "")}`}
                          className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-[#772b38]/40 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#772b38] transition-colors"
                        >
                          <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#772b38] flex items-center justify-center shrink-0">
                            <Phone className="w-4 h-4" />
                          </div>
                          <span className="truncate">{member.phone}</span>
                        </a>
                        <a
                          href={`mailto:${member.email}`}
                          className="flex items-center gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0f2c59]/40 text-xs sm:text-sm font-bold text-slate-700 hover:text-[#0f2c59] transition-colors"
                        >
                          <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0f2c59] flex items-center justify-center shrink-0">
                            <Mail className="w-4 h-4" />
                          </div>
                          <span className="truncate">{member.email}</span>
                        </a>
                      </div>

                      {/* Core Responsibilities */}
                      <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Key Operational Focus
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {member.tags.map((tag, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-xs px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200 font-semibold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Connect Button */}
                      <div className="pt-2">
                        <Link
                          href={`/contact?subject=Core+Team+Inquiry+-+${encodeURIComponent(member.name)}`}
                        >
                          <Button
                            size="lg"
                            className="bg-[#0f2c59] hover:bg-[#772b38] text-white rounded-xl text-xs sm:text-sm font-bold h-11 px-6 transition-colors shadow-sm cursor-pointer gap-2"
                          >
                            <span>Connect with {member.role}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
