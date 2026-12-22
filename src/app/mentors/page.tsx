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
  Phone,
  Mail,
  Pause,
  Play,
  LayoutGrid,
} from "lucide-react";
import { useSiteContent } from "@/context/ContentContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeUp } from "@/components/animations/LightAnimations";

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

const REMOVED_MENTOR_NAME_KEYS = new Set([
  "drplillyflorence",
  "plillyflorence",
  "lillyflorence",
  "drsravimaran",
  "sravimaran",
  "ravimaran",
  "masterincubationcorecommittee",
  "drrannamalai",
  "drsannamalai",
  "annamalai",
  "ermeerakrishnan",
  "meerakrishnan",
  "proftsundararajan",
  "tsundararajan",
  "sundararajan",
]);

const REMOVED_MENTOR_PATTERN =
  /lilly\s*florence|ravimaran|core\s*committee|annamalai|meera\s*krishnan|sundararajan/i;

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

interface FacultyMentorItem {
  id: string;
  name: string;
  role: string;
  department: string;
  image: string;
}

const INSTITUTIONAL_MENTORS: FacultyMentorItem[] = [
  {
    id: "fm_hemalatha_mba",
    name: "Hemalatha",
    role: "Director",
    department: "Department of MBA · MAMCET",
    image: "/images/mentors/faculty/hemalatha-mba-director.jpg",
  },
  {
    id: "fm_senthil_mca",
    name: "Senthil Kumar",
    role: "Faculty Mentor",
    department: "Department of MCA · MAMCET",
    image: "/images/mentors/faculty/senthil-kumar-mca.jpg",
  },
  {
    id: "fm_aswathy",
    name: "Aswathy",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/aswathy.jpg",
  },
  {
    id: "fm_balamurugan",
    name: "Balamurugan",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/balamurugan.jpg",
  },
  {
    id: "fm_jhansi_rani",
    name: "Jhansi Rani",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/jhansi-rani.jpg",
  },
  {
    id: "fm_karthika",
    name: "Karthika",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/karthika.jpg",
  },
  {
    id: "fm_kavitha",
    name: "Kavitha",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/kavitha.jpg",
  },
  {
    id: "fm_lillypet",
    name: "Lillypet",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/lillypet.jpg",
  },
  {
    id: "fm_madhumitha",
    name: "Madhumitha",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/madhumitha.jpg",
  },
  {
    id: "fm_mayavel",
    name: "Mayavel",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/mayavel.jpg",
  },
  {
    id: "fm_nagendran",
    name: "Nagendran",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/nagendran.jpg",
  },
  {
    id: "fm_narmada",
    name: "Narmada",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/narmada.jpg",
  },
  {
    id: "fm_raja",
    name: "Raja",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/raja.jpg",
  },
  {
    id: "fm_roseline",
    name: "Roseline",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/roseline.jpg",
  },
  {
    id: "fm_stephen",
    name: "Stephen",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/stephen.jpg",
  },
  {
    id: "fm_vignesh",
    name: "Vignesh",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/vignesh.jpg",
  },
  {
    id: "fm_vijay_anand",
    name: "Vijay Anand",
    role: "Institutional Mentor",
    department: "MAMCET Incubation Panel",
    image: "/images/mentors/faculty/vijay-anand.jpg",
  },
];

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

function FacultyMentorCard({
  mentor,
  tone = "blue",
  compact = false,
}: {
  mentor: FacultyMentorItem;
  tone?: "blue" | "crimson";
  compact?: boolean;
}) {
  const isBlue = tone === "blue";
  const cardColors = isBlue
    ? "bg-gradient-to-b from-[#0d2654] to-[#081736] border-sky-400/20 hover:border-sky-300/65"
    : "bg-gradient-to-b from-[#2f1536] via-[#181b47] to-[#0a1c42] border-rose-300/20 hover:border-rose-300/65";
  const overlayGradient = isBlue
    ? "from-[#081736] via-[#081736]/15 to-transparent"
    : "from-[#0d193b] via-[#0d193b]/15 to-transparent";

  return (
    <Link
      href={`/contact?subject=${encodeURIComponent(`Request for Mentorship - ${mentor.name}`)}`}
      className={`group/card ${
        compact ? "w-full" : "w-[215px] sm:w-[248px] shrink-0"
      } rounded-2xl border overflow-hidden shadow-[0_18px_40px_-14px_rgba(2,10,30,0.85)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between ${cardColors}`}
    >
      <div className="relative aspect-[4/4.35] w-full overflow-hidden bg-slate-100">
        <img
          src={mentor.image}
          alt={mentor.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top scale-[1.03] group-hover/card:scale-[1.07] transition-transform duration-500 ease-out"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/logos/official-mif-logo.png";
          }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${overlayGradient} pointer-events-none`}
        />
      </div>

      <div className={`${compact ? "p-3.5 sm:p-4" : "p-4 sm:p-5"} -mt-3 relative z-10 space-y-1`}>
        <div
          className={`text-[10px] font-bold uppercase tracking-[0.14em] truncate ${
            isBlue ? "text-sky-300" : "text-rose-200"
          }`}
        >
          {mentor.role}
        </div>
        <h3 className="text-sm sm:text-base font-black !text-white font-display tracking-tight truncate">
          {mentor.name}
        </h3>
        <p
          className={`text-[11px] sm:text-xs truncate ${
            isBlue ? "text-blue-100/80" : "text-rose-50/80"
          }`}
        >
          {mentor.department}
        </p>
        {!compact && (
          <div
            className={`pt-2 flex items-center gap-1.5 text-[11px] font-bold opacity-85 group-hover/card:text-white group-hover/card:opacity-100 transition-colors ${
              isBlue ? "text-sky-300" : "text-[#ff8097]"
            }`}
          >
            <span>Request for Mentorship</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/card:translate-x-0.5 transition-transform" />
          </div>
        )}
      </div>
    </Link>
  );
}

export default function MentorsPage() {
  const { content } = useSiteContent();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Domains");
  const [mentorsList, setMentorsList] = useState<MentorProfileItem[]>(MENTORS_LIST);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [showAllPanelGrid, setShowAllPanelGrid] = useState(false);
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
      const normalizedKey = normalizeNameKey(mentor.name);
      if (
        mentor.id === "m_santhosh" ||
        mentor.id === "m_hemalatha" ||
        mentor.id === "m_lilly" ||
        mentor.id === "m_ravimaran" ||
        mentor.id === "m_team" ||
        mentor.id === "mentor_1" ||
        mentor.id === "mentor_2" ||
        mentor.id === "mentor_3" ||
        mentor.image.includes("team-of-incubation") ||
        CORE_TEAM_NAME_KEYS.has(normalizedKey) ||
        REMOVED_MENTOR_NAME_KEYS.has(normalizedKey) ||
        REMOVED_MENTOR_PATTERN.test(mentor.name)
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

  const filteredFacultyMentors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return INSTITUTIONAL_MENTORS;
    return INSTITUTIONAL_MENTORS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const marqueeRow1 = useMemo(() => INSTITUTIONAL_MENTORS.slice(0, 9), []);
  const marqueeRow2 = useMemo(() => INSTITUTIONAL_MENTORS.slice(9), []);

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

        gsap.fromTo(
          row,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play none none reverse",
            },
          }
        );

        if (leftPanel) {
          gsap.fromTo(
            leftPanel,
            { opacity: 0, x: -36 },
            {
              opacity: 1,
              x: 0,
              duration: 0.9,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                end: "bottom 12%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        if (rightPanel) {
          gsap.fromTo(
            rightPanel,
            { opacity: 0, x: 36 },
            {
              opacity: 1,
              x: 0,
              duration: 0.9,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                end: "bottom 12%",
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
    <div ref={directoryRef} className="pt-24 sm:pt-28 pb-20 min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden">
      {/* =========================================================================
          HERO & MASTHEAD SECTION
         ========================================================================= */}
      <section className="relative py-14 sm:py-18 overflow-hidden bg-gradient-to-b from-white via-slate-50/80 to-slate-50 border-b border-slate-200/80">
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div className="absolute -top-12 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(119,43,56,0.08),transparent_70%)] rounded-full" />
          <div className="absolute -bottom-12 left-1/3 w-96 h-96 bg-[radial-gradient(circle,rgba(59,130,246,0.08),transparent_70%)] rounded-full" />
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
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-[#0f2c59]/30 transition-colors">
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">24+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Empaneled Mentors</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-[#772b38]/30 transition-colors">
              <div className="text-2xl sm:text-3xl font-black text-[#772b38] font-display">100+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">1-on-1 Clinic Hours</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-[#0f2c59]/30 transition-colors">
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">₹15L</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">MSME &amp; TANSEED Support</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-600/30 transition-colors">
              <div className="text-2xl sm:text-3xl font-black text-blue-700 font-display">8+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Bilateral Industry MoUs</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SEARCH & FILTER CONTROLS
         ========================================================================= */}
      <section className="py-5 sm:py-6 bg-white/95 border-b border-slate-200/80 sticky top-[56px] md:top-[84px] z-30 shadow-xs backdrop-blur-md">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                placeholder="Search mentors by name, designation, or department..."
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
          01. ALTERNATING LEFT / RIGHT EXECUTIVE MENTORS SHOWCASE
         ========================================================================= */}
      {(filteredMentors.length > 0 || filteredFacultyMentors.length === 0) && (
        <section className="relative py-16 sm:py-22 bg-gradient-to-b from-[#040e24] via-[#091e47] to-[#0d2a5c] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16),transparent_70%)]" />
            <div className="absolute top-1/2 right-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.16),transparent_70%)]" />
            <div className="absolute -bottom-24 left-1/3 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(119,43,56,0.24),transparent_70%)]" />
          </div>

          <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8">
            {filteredMentors.length === 0 ? (
              <div className="text-center py-20 bg-white/10 rounded-3xl border border-white/20 p-8 text-white">
                <Users className="w-12 h-12 text-sky-200 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white">No mentors found</h3>
                <p className="text-sm text-blue-100 mt-1 max-w-md mx-auto">
                  No mentor matches your current search or category filter. Try clearing filters to view all advisors.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All Domains");
                  }}
                  className="mt-4 rounded-xl text-xs bg-white text-[#0f2c59] border-white hover:bg-sky-50 cursor-pointer"
                >
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-8 sm:space-y-10">
                {filteredMentors.map((mentor, idx) => {
                  const isPhotoLeft = idx % 2 === 0;
                  const portraitPanelSide = isPhotoLeft ? "left" : "right";
                  const contentPanelSide = isPhotoLeft ? "right" : "left";

                  const cardThemeClass = isPhotoLeft
                    ? "bg-gradient-to-r from-[#07193b] via-[#0e2d66] to-[#1a4794] border border-sky-400/25 shadow-[0_24px_60px_-15px_rgba(2,10,30,0.8)] hover:border-sky-300/50"
                    : "bg-gradient-to-r from-[#4b162f] via-[#2b1a4d] to-[#0f2454] border border-rose-300/25 shadow-[0_24px_60px_-15px_rgba(2,10,30,0.8)] hover:border-rose-300/50";

                  const imageEdgeBlendClass = isPhotoLeft
                    ? "bg-gradient-to-r from-transparent via-[#0b2554]/20 to-[#0d2a60]"
                    : "bg-gradient-to-l from-transparent via-[#1c214f]/20 to-[#1e1f50]";

                  const imageBottomBlendClass = isPhotoLeft
                    ? "bg-gradient-to-t from-[#07193b]/80 via-[#07193b]/15 to-transparent"
                    : "bg-gradient-to-t from-[#0f2454]/80 via-[#0f2454]/15 to-transparent";

                  return (
                    <div
                      key={mentor.id}
                      data-mentor-row
                      className={`rounded-3xl ${cardThemeClass} overflow-hidden transition-all duration-300 grid grid-cols-1 md:grid-cols-12 items-stretch group`}
                    >
                      <div
                        data-mentor-panel={portraitPanelSide}
                        className={`md:col-span-4 relative aspect-[4/4.2] md:aspect-auto md:min-h-[340px] overflow-hidden ${
                          isPhotoLeft ? "md:order-1" : "md:order-2"
                        }`}
                      >
                        <img
                          src={mentor.image}
                          alt={mentor.name}
                          loading={idx === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/logos/official-mif-logo.png";
                          }}
                        />
                        <div
                          className={`hidden md:block absolute inset-y-0 ${
                            isPhotoLeft ? "right-0" : "left-0"
                          } w-28 pointer-events-none ${imageEdgeBlendClass}`}
                        />
                        <div className={`absolute inset-0 pointer-events-none ${imageBottomBlendClass}`} />
                      </div>

                      <div
                        data-mentor-panel={contentPanelSide}
                        className={`md:col-span-8 p-6 sm:p-9 lg:p-11 flex flex-col justify-center space-y-4 ${
                          isPhotoLeft ? "md:order-2" : "md:order-1"
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div
                            className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                              isPhotoLeft ? "text-sky-300" : "text-rose-200"
                            }`}
                          >
                            {mentor.organization}
                          </div>

                          <h2 className="text-2xl sm:text-3xl font-black !text-white font-display tracking-tight leading-snug drop-shadow-xs">
                            {mentor.name}
                          </h2>

                          <div
                            className={`text-sm sm:text-base font-bold ${
                              isPhotoLeft ? "text-sky-100" : "text-rose-100"
                            }`}
                          >
                            {mentor.role}
                          </div>

                          {mentor.qualifications && (
                            <div
                              className={`text-xs sm:text-sm font-semibold ${
                                isPhotoLeft ? "text-blue-200/85" : "text-rose-200/80"
                              }`}
                            >
                              {mentor.qualifications}
                            </div>
                          )}
                        </div>

                        <p
                          className={`text-sm sm:text-base leading-relaxed font-normal max-w-3xl ${
                            isPhotoLeft ? "text-slate-200/95" : "text-rose-50/90"
                          }`}
                        >
                          {mentor.bio}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <Link
                            href={`/contact?subject=${encodeURIComponent(`Request for Mentorship - ${mentor.name}`)}`}
                          >
                            <Button
                              size="default"
                              className={
                                isPhotoLeft
                                  ? "bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-400 hover:from-white hover:to-sky-100 text-slate-950 rounded-xl text-xs sm:text-sm font-bold h-10 px-6 transition-all shadow-lg shadow-sky-500/20 cursor-pointer gap-2 border-0"
                                  : "bg-gradient-to-r from-[#ff8097] via-rose-400 to-amber-300 hover:from-white hover:to-rose-100 text-slate-950 rounded-xl text-xs sm:text-sm font-bold h-10 px-6 transition-all shadow-lg shadow-rose-500/20 cursor-pointer gap-2 border-0"
                              }
                            >
                              <span>Request for Mentorship</span>
                              <ArrowRight className="w-4 h-4" />
                            </Button>
                          </Link>

                          {mentor.linkedIn && (
                            <a
                              href={mentor.linkedIn}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-10 px-4 rounded-xl border border-white/25 bg-white/10 backdrop-blur-xs inline-flex items-center gap-2 text-xs font-semibold !text-white hover:bg-white/20 hover:border-white/45 transition-colors"
                              title="LinkedIn Profile"
                            >
                              <Linkedin className="w-4 h-4" />
                              <span>LinkedIn</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* =========================================================================
          02. INSTITUTIONAL MENTOR PANEL (DUAL-TRACK RUNNING MARQUEE SHOWCASE)
         ========================================================================= */}
      <section className="relative py-16 sm:py-22 bg-gradient-to-b from-[#071636] via-[#051029] to-[#08193d] border-t border-sky-400/15 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12),transparent_70%)]" />
          <div className="absolute bottom-0 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(119,43,56,0.2),transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8 mb-10 sm:mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
                Faculty &amp; Domain Advisors
              </div>
              <h2 className="text-3xl sm:text-4xl font-black !text-white font-display tracking-tight">
                Institutional{" "}
                <span className="bg-gradient-to-r from-sky-300 to-[#ff8097] bg-clip-text text-transparent">
                  Mentor Panel
                </span>
              </h2>
              <p className="text-sm sm:text-base text-blue-100/90 font-normal leading-relaxed">
                Dedicated academic directors and faculty mentors guiding MAMCET innovators across research validation, business strategy, and engineering execution.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {!showAllPanelGrid && searchTerm.trim() === "" && (
                <button
                  type="button"
                  onClick={() => setMarqueePaused((p) => !p)}
                  className="inline-flex items-center gap-2 px-4 h-10 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {marqueePaused ? (
                    <Play className="w-3.5 h-3.5 text-sky-300" />
                  ) : (
                    <Pause className="w-3.5 h-3.5 text-sky-300" />
                  )}
                  <span>{marqueePaused ? "Resume Reel" : "Pause Reel"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowAllPanelGrid((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-400 hover:from-white hover:to-sky-100 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-sky-500/20 cursor-pointer"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>
                  {showAllPanelGrid ? "Running Marquee View" : `View All (${INSTITUTIONAL_MENTORS.length})`}
                </span>
              </button>
            </div>
          </div>
        </div>

        {showAllPanelGrid || searchTerm.trim() !== "" ? (
          <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8">
            {filteredFacultyMentors.length === 0 ? (
              <div className="text-center py-10 rounded-2xl bg-white/5 border border-white/15 text-blue-100 text-sm">
                No faculty panel mentors matched &ldquo;{searchTerm}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
                {filteredFacultyMentors.map((mentor, idx) => (
                  <FacultyMentorCard
                    key={mentor.id}
                    mentor={mentor}
                    tone={idx % 2 === 0 ? "blue" : "crimson"}
                    compact
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="relative w-full space-y-6 sm:space-y-8 overflow-hidden group/marquee">
            {/* Soft Left & Right Edge Fade Masks */}
            <div className="absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#051029] via-[#051029]/85 to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#051029] via-[#051029]/85 to-transparent z-20 pointer-events-none" />

            {/* Row 1: Flowing Left -> Right */}
            <div
              style={{ animationPlayState: marqueePaused ? "paused" : undefined }}
              className="flex w-max gap-5 sm:gap-6 animate-marquee-ltr-slow group-hover/marquee:[animation-play-state:paused]"
            >
              {[...marqueeRow1, ...marqueeRow1].map((mentor, idx) => (
                <FacultyMentorCard
                  key={`mr1-${mentor.id}-${idx}`}
                  mentor={mentor}
                  tone="blue"
                />
              ))}
            </div>

            {/* Row 2: Flowing Right -> Left */}
            <div
              style={{ animationPlayState: marqueePaused ? "paused" : undefined }}
              className="flex w-max gap-5 sm:gap-6 animate-marquee-rtl-slow group-hover/marquee:[animation-play-state:paused]"
            >
              {[...marqueeRow2, ...marqueeRow2].map((mentor, idx) => (
                <FacultyMentorCard
                  key={`mr2-${mentor.id}-${idx}`}
                  mentor={mentor}
                  tone="crimson"
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          03. MIF MENTORSHIP FRAMEWORK (4 STRUCTURED PILLARS)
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
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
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

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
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

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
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

            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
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
          04. JOIN AS A MENTOR CTA BANNER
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
          05. OUR CORE TEAM (TWO SEPARATE FULL-WIDTH ALTERNATING GRADIENT CARDS)
         ========================================================================= */}
      <section className="relative py-16 sm:py-22 bg-gradient-to-b from-[#040e24] via-[#091e47] to-[#0d2a5c] border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16),transparent_70%)]" />
          <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(119,43,56,0.24),transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl font-black !text-white font-display tracking-tight">
              Our Core <span className="bg-gradient-to-r from-sky-300 to-[#ff8097] bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 mt-2.5 font-normal leading-relaxed">
              Dedicated incubation management and technical coordination personnel guiding cohorts from intake to grant execution.
            </p>
          </div>

          <div className="space-y-8 sm:space-y-10">
            {coreTeamMembers.map((member, idx) => {
              const isPhotoLeft = idx % 2 === 0;
              const portraitPanelSide = isPhotoLeft ? "left" : "right";
              const contentPanelSide = isPhotoLeft ? "right" : "left";

              const cardThemeClass = isPhotoLeft
                ? "bg-gradient-to-r from-[#07193b] via-[#0e2d66] to-[#1a4794] border border-sky-400/25 shadow-[0_24px_60px_-15px_rgba(2,10,30,0.8)] hover:border-sky-300/50"
                : "bg-gradient-to-r from-[#4b162f] via-[#2b1a4d] to-[#0f2454] border border-rose-300/25 shadow-[0_24px_60px_-15px_rgba(2,10,30,0.8)] hover:border-rose-300/50";

              const imageEdgeBlendClass = isPhotoLeft
                ? "bg-gradient-to-r from-transparent via-[#0b2554]/20 to-[#0d2a60]"
                : "bg-gradient-to-l from-transparent via-[#1c214f]/20 to-[#1e1f50]";

              const imageBottomBlendClass = isPhotoLeft
                ? "bg-gradient-to-t from-[#07193b]/80 via-[#07193b]/15 to-transparent"
                : "bg-gradient-to-t from-[#0f2454]/80 via-[#0f2454]/15 to-transparent";

              return (
                <div
                  key={member.id}
                  data-mentor-row
                  className={`rounded-3xl ${cardThemeClass} overflow-hidden transition-all duration-300 grid grid-cols-1 md:grid-cols-12 items-stretch group`}
                >
                  <div
                    data-mentor-panel={portraitPanelSide}
                    className={`md:col-span-4 relative aspect-[4/4.2] md:aspect-auto md:min-h-[340px] overflow-hidden ${
                      isPhotoLeft ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/logos/official-mif-logo.png";
                      }}
                    />
                    <div
                      className={`hidden md:block absolute inset-y-0 ${
                        isPhotoLeft ? "right-0" : "left-0"
                      } w-28 pointer-events-none ${imageEdgeBlendClass}`}
                    />
                    <div className={`absolute inset-0 pointer-events-none ${imageBottomBlendClass}`} />
                  </div>

                  <div
                    data-mentor-panel={contentPanelSide}
                    className={`md:col-span-8 p-6 sm:p-9 lg:p-11 flex flex-col justify-center space-y-4 ${
                      isPhotoLeft ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div
                        className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                          isPhotoLeft ? "text-sky-300" : "text-rose-200"
                        }`}
                      >
                        {member.affiliation}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black !text-white font-display tracking-tight leading-snug drop-shadow-xs">
                        {member.name}
                      </h3>

                      <div
                        className={`text-sm sm:text-base font-bold ${
                          isPhotoLeft ? "text-sky-100" : "text-rose-100"
                        }`}
                      >
                        {member.role}
                      </div>
                    </div>

                    <p
                      className={`text-sm sm:text-base leading-relaxed font-normal max-w-3xl ${
                        isPhotoLeft ? "text-slate-200/95" : "text-rose-50/90"
                      }`}
                    >
                      {member.bio}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-medium text-blue-100">
                      <a
                        href={`tel:${member.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                      >
                        <Phone className={`w-3.5 h-3.5 ${isPhotoLeft ? "text-sky-300" : "text-rose-300"}`} />
                        <span>{member.phone}</span>
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                      >
                        <Mail className={`w-3.5 h-3.5 ${isPhotoLeft ? "text-sky-300" : "text-rose-300"}`} />
                        <span>{member.email}</span>
                      </a>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/contact?subject=${encodeURIComponent(`Request for Mentorship - ${member.name}`)}`}
                      >
                        <Button
                          size="default"
                          className={
                            isPhotoLeft
                              ? "bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-400 hover:from-white hover:to-sky-100 text-slate-950 rounded-xl text-xs sm:text-sm font-bold h-10 px-6 transition-all shadow-lg shadow-sky-500/20 cursor-pointer gap-2 border-0"
                              : "bg-gradient-to-r from-[#ff8097] via-rose-400 to-amber-300 hover:from-white hover:to-rose-100 text-slate-950 rounded-xl text-xs sm:text-sm font-bold h-10 px-6 transition-all shadow-lg shadow-rose-500/20 cursor-pointer gap-2 border-0"
                          }
                        >
                          <span>Request for Mentorship</span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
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
