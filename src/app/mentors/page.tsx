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
  GraduationCap,
  Briefcase,
  Calendar,
  Award,
  X,
} from "lucide-react";
import { useSiteContent } from "@/context/ContentContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(Dr\.|Mrs\.|Ms\.|Mr\.|Prof\.|Er\.)\s*/i, "")
    .trim();
  const parts = cleaned.split(/[\s.]+/).filter((p) => p.length > 1);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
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
  qualifications: string;
  role: string;
  affiliation: string;
  dateOfJoining: string;
  experience: string;
  innovatorsGuided: number;
  bio: string;
  image: string;
  phone: string;
  email: string;
  category: string;
}

interface FacultyMentorItem {
  id: string;
  name: string;
  qualifications: string;
  role: string;
  department: string;
  category: string;
  dateOfJoining: string;
  experience: string;
  innovatorsGuided: number;
  focus: string;
  image?: string;
}

// Complete Official MIF – MAMCET Empaneled Faculty & Academic Mentors (#4 & #7–#28)
const INSTITUTIONAL_MENTORS: FacultyMentorItem[] = [
  {
    id: "fm_hemalatha_mba",
    name: "Dr. M. Hemalatha",
    qualifications: "M.E., Ph.D.",
    role: "Principal and Professor",
    department: "MIF – MAMCET Academic Panel",
    category: "Incubation & Grants",
    dateOfJoining: "16.11.2017",
    experience: "22 Years",
    innovatorsGuided: 32,
    focus: "Business Model Validation, Management Strategy & Venture Readiness",
    image: "/images/mentors/faculty/hemalatha-mba-director.jpg",
  },
  {
    id: "fm_jansi_rani",
    name: "Dr. P. G. Jansi Rani",
    qualifications: "M.Sc., M.Phil., Ph.D.",
    role: "Founder and Professor",
    department: "Applied Sciences & Research Innovation",
    category: "AI & Deep-Tech",
    dateOfJoining: "01.09.2025",
    experience: "33 Years",
    innovatorsGuided: 100,
    focus: "Translational Research, Intellectual Property & Venture Ideation",
    image: "/images/mentors/faculty/jhansi-rani.jpg",
  },
  {
    id: "fm_ramesh_kumar",
    name: "Dr. G. B. Ramesh Kumar",
    qualifications: "M.E., Ph.D.",
    role: "Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "04.02.2026",
    experience: "22 Years",
    innovatorsGuided: 90,
    focus: "Product Design, Prototyping Standards & Industrial R&D",
    image: "/images/mentors/faculty/ramesh-kumar.jpg",
  },
  {
    id: "fm_roseline",
    name: "Dr. S. Roseline",
    qualifications: "M.E., Ph.D.",
    role: "Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "12.06.2020",
    experience: "26 Years",
    innovatorsGuided: 120,
    focus: "Applied Computing, Patent Filing & Student Research Commercialization",
    image: "/images/mentors/faculty/roseline.jpg",
  },
  {
    id: "fm_balamurugan",
    name: "Mr. K. Balamurugan",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "23.02.2023",
    experience: "34 Years",
    innovatorsGuided: 136,
    focus: "Manufacturing Engineering, Hardware Fabrication & MSME Prototypes",
    image: "/images/mentors/faculty/balamurugan.jpg",
  },
  {
    id: "fm_rethinagiri",
    name: "Dr. V. Rethinagiri",
    qualifications: "M.Sc., M.Phil., Ph.D.",
    role: "Professor",
    department: "Sciences & Clean-Tech Panel",
    category: "Incubation & Grants",
    dateOfJoining: "01.11.2021",
    experience: "22 Years",
    innovatorsGuided: 15,
    focus: "Clean-Tech Materials, Proof-of-Concept Testing & Grant Dossiers",
  },
  {
    id: "fm_karthika",
    name: "Dr. R. Karthika",
    qualifications: "M.B.A., M.Phil., Ph.D.",
    role: "Professor",
    department: "Management & Entrepreneurship Panel",
    category: "Seed Funding",
    dateOfJoining: "02.07.2018",
    experience: "20 Years",
    innovatorsGuided: 15,
    focus: "Venture Finance, Market Sizing & StartupTN Pitch Preparation",
    image: "/images/mentors/faculty/karthika.jpg",
  },
  {
    id: "fm_senthilkumar",
    name: "Dr. S. Senthilkumar",
    qualifications: "M.B.A., M.Phil., Ph.D.",
    role: "Associate Professor",
    department: "Management & MCA Innovation Panel",
    category: "Seed Funding",
    dateOfJoining: "02.09.2021",
    experience: "18 Years",
    innovatorsGuided: 90,
    focus: "Go-to-Market Execution, Revenue Modeling & Enterprise Sales",
    image: "/images/mentors/faculty/senthil-kumar-mca.jpg",
  },
  {
    id: "fm_geetha_devi",
    name: "Dr. P. Geetha Devi",
    qualifications: "M.Sc., M.Phil., Ph.D.",
    role: "Associate Professor",
    department: "MIF – MAMCET Research Panel",
    category: "Incubation & Grants",
    dateOfJoining: "17.12.2019",
    experience: "20 Years",
    innovatorsGuided: 10,
    focus: "Academic Research Translation & Interdisciplinary Ideation",
  },
  {
    id: "fm_t_kavitha",
    name: "Mrs. T. Kavitha",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "03.07.2023",
    experience: "22 Years",
    innovatorsGuided: 60,
    focus: "Software Architecture, AI Applications & Technical MVP Reviews",
    image: "/images/mentors/faculty/kavitha.jpg",
  },
  {
    id: "fm_lillypet",
    name: "Mrs. S. Lillypet",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "28.01.2016",
    experience: "18 Years",
    innovatorsGuided: 8,
    focus: "Signal Processing, Data Systems & Early-Stage Prototype Clinics",
    image: "/images/mentors/faculty/lillypet.jpg",
  },
  {
    id: "fm_mathumitha",
    name: "Ms. M. Mathumitha",
    qualifications: "M.E., Ph.D. (Ongoing)",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "28.10.2022",
    experience: "4 Years",
    innovatorsGuided: 22,
    focus: "Student Ideathons, Smart Automation & Software Prototyping",
    image: "/images/mentors/faculty/madhumitha.jpg",
  },
  {
    id: "fm_narmada",
    name: "Mrs. R. Narmada",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "05.02.2025",
    experience: "9 Years",
    innovatorsGuided: 10,
    focus: "Embedded Systems, Sensor Integration & Lab Bench Testing",
    image: "/images/mentors/faculty/narmada.jpg",
  },
  {
    id: "fm_asvathi",
    name: "Mrs. J. Asvathi",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "10.02.2025",
    experience: "7 Years",
    innovatorsGuided: 14,
    focus: "Full-Stack Engineering, Product UX & Hackathon Mentoring",
    image: "/images/mentors/faculty/aswathy.jpg",
  },
  {
    id: "fm_s_kavitha",
    name: "Mrs. S. Kavitha",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "01.06.2011",
    experience: "21 Years",
    innovatorsGuided: 20,
    focus: "Electronic Circuits, Power Systems & Hardware Reliability",
  },
  {
    id: "fm_delphin_mary",
    name: "Mrs. P. Delphin Mary",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Incubation & Grants",
    dateOfJoining: "09.10.2024",
    experience: "20 Years",
    innovatorsGuided: 5,
    focus: "Project Feasibility Reviews & Student Cohort Readiness",
  },
  {
    id: "fm_mayavel",
    name: "Mr. N. Mayavel",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "12.06.2019",
    experience: "14 Years",
    innovatorsGuided: 40,
    focus: "CAD Modeling, 3D Printing & Mechanical Product Engineering",
    image: "/images/mentors/faculty/mayavel.jpg",
  },
  {
    id: "fm_nagendran",
    name: "Mr. J. Nagendran",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "26.07.2023",
    experience: "14 Years",
    innovatorsGuided: 45,
    focus: "IoT Hardware, Industrial Automation & Field Deployment",
    image: "/images/mentors/faculty/nagendran.jpg",
  },
  {
    id: "fm_vijay_anand",
    name: "Mr. M. Vijay Anand",
    qualifications: "M.E., Ph.D.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "04.11.2024",
    experience: "14 Years",
    innovatorsGuided: 38,
    focus: "Intelligent Systems, Deep-Tech PoCs & Research Publications",
    image: "/images/mentors/faculty/vijay-anand.jpg",
  },
  {
    id: "fm_raja",
    name: "Mr. T. Raja",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "17.03.2026",
    experience: "11 Years",
    innovatorsGuided: 15,
    focus: "Embedded Prototyping, Hardware Testing & Student Ventures",
    image: "/images/mentors/faculty/raja.jpg",
  },
  {
    id: "fm_gopalsamy",
    name: "Mr. P. Gopalsamy",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Hardware & IoT",
    dateOfJoining: "17.06.2013",
    experience: "13 Years 5 Months",
    innovatorsGuided: 40,
    focus: "Engineering Fabrication, Workshop Tooling & Hardware MVPs",
  },
  {
    id: "fm_maria_stephen",
    name: "Mr. A. Maria Stephen",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "Incubation & Grants",
    dateOfJoining: "15.06.2016",
    experience: "14 Years",
    innovatorsGuided: 45,
    focus: "MSME Proposal Drafting, Technical Audits & Prototype Validation",
    image: "/images/mentors/faculty/stephen.jpg",
  },
  {
    id: "fm_vignesh_kumar",
    name: "Mr. P. Vignesh Kumar",
    qualifications: "M.E.",
    role: "Assistant Professor",
    department: "MIF – MAMCET Engineering Panel",
    category: "AI & Deep-Tech",
    dateOfJoining: "29.06.2026",
    experience: "9 Years",
    innovatorsGuided: 10,
    focus: "Emerging Digital Solutions, Cloud MVPs & Student Mentoring",
    image: "/images/mentors/faculty/vignesh.jpg",
  },
];

// Core Incubation Operations Team (#5 & #6 from Official MIF Mentors List)
const CORE_TEAM_DEFAULTS: CoreTeamMember[] = [
  {
    id: "core_santhosh",
    name: "Mr. M. Santhosh Kumar",
    qualifications: "M.F.Sc.",
    role: "Incubation Manager",
    affiliation: "MASTeR Incubation Foundation · StartupTN Hub",
    dateOfJoining: "21.09.2026",
    experience: "2.5 Years",
    innovatorsGuided: 16,
    bio: "Drives day-to-day incubation operations, founder cohort selection, TANSEED / MSME grant applications, and strategic industry collaboration for resident ventures.",
    image: "/images/incubation/santhosh.jpeg",
    phone: "+91 9361697702",
    email: "incubationmanager@mamcet.com",
    category: "Incubation & Grants",
  },
  {
    id: "core_hemalatha",
    name: "Ms. Hemalatha Balakrishnan",
    qualifications: "M.E.",
    role: "Incubation Coordinator & Assistant Professor",
    affiliation: "Department of ECE, MAMCET & MIF",
    dateOfJoining: "09.06.2023",
    experience: "21 Years",
    innovatorsGuided: 50,
    bio: "Spearheads student ideation, hardware & IoT prototyping benches, patent prior-art review, design hackathons, and interdisciplinary engineering research translation.",
    image: "/images/incubation/incubation-coordinator-hemalatha.jpeg",
    phone: "+91 6381945574",
    email: "hemalathabalakrishnan.ece@mamcet.com",
    category: "Hardware & IoT",
  },
];

function FacultyMarqueeCard({
  mentor,
  compact = false,
  onSelect,
}: {
  mentor: FacultyMentorItem;
  compact?: boolean;
  onSelect: (mentor: FacultyMentorItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasPhoto = Boolean(mentor.image) && !imgFailed;

  return (
    <button
      type="button"
      onClick={() => onSelect(mentor)}
      className={`group/card text-left ${
        compact ? "w-full" : "w-[228px] sm:w-[252px] shrink-0"
      } rounded-2xl bg-[#0c1d3d] border border-slate-700/75 hover:border-sky-300/70 overflow-hidden shadow-lg hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer`}
    >
      <div className="relative aspect-[4/4.1] w-full overflow-hidden bg-gradient-to-br from-[#102954] via-[#0c1d3d] to-[#271528]">
        {hasPhoto ? (
          <img
            src={mentor.image}
            alt={mentor.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top scale-[1.03] group-hover/card:scale-[1.07] transition-transform duration-500 ease-out"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-400/20 via-white/10 to-[#772b38]/35 border border-white/20 flex items-center justify-center shadow-inner mb-2">
              <span className="text-2xl font-black tracking-tight text-white font-display">
                {getInitials(mentor.name)}
              </span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-200/80">
              MIF · MAMCET Panel
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1d3d] via-[#0c1d3d]/15 to-transparent pointer-events-none" />

        {/* Experience Pill */}
        <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#071530]/95 border border-white/15 text-[10px] font-bold text-sky-200">
          {mentor.experience}
        </div>
      </div>

      <div className="p-3.5 sm:p-4 -mt-2 relative z-10 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.11em] text-sky-300 truncate">
            {mentor.role}
          </div>
          <h3 className="text-sm sm:text-[15px] font-bold !text-white font-display tracking-tight truncate">
            {mentor.name}
          </h3>
          <p className="text-[11px] font-medium text-slate-300 truncate">
            {mentor.qualifications}
          </p>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10.5px] text-slate-300">
          <span className="font-semibold text-emerald-300">
            {mentor.innovatorsGuided} Innovators Guided
          </span>
          <span className="text-slate-400">Since {mentor.dateOfJoining.split(".").pop()}</span>
        </div>
      </div>
    </button>
  );
}

export default function MentorsPage() {
  const { content } = useSiteContent();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Domains");
  const [mentorsList, setMentorsList] = useState<MentorProfileItem[]>(MENTORS_LIST);
  const [selectedPanelMentor, setSelectedPanelMentor] = useState<FacultyMentorItem | null>(null);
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

  // Verified aggregate metrics across the 28 official MIF – MAMCET Mentors
  const totalGuidedCount = useMemo(() => {
    const executiveGuided = MENTORS_LIST.reduce(
      (sum, m) => sum + (m.innovatorsGuided || 0),
      0
    );
    const panelGuided = INSTITUTIONAL_MENTORS.reduce(
      (sum, m) => sum + m.innovatorsGuided,
      0
    );
    return executiveGuided + panelGuided;
  }, []);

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
        (mentor.experience || "").toLowerCase().includes(q) ||
        mentor.expertise.some((e) => e.toLowerCase().includes(q)) ||
        mentor.bio.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "All Domains" ||
        mentor.category === selectedCategory ||
        mentor.expertise.some((e) => e.toLowerCase().includes(selectedCategory.toLowerCase()));

      return matchesSearch && matchesCategory;
    });
  }, [mentorsList, searchTerm, selectedCategory]);

  const filteredCoreTeam = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return coreTeamMembers.filter((member) => {
      const matchesSearch =
        q === "" ||
        member.name.toLowerCase().includes(q) ||
        member.qualifications.toLowerCase().includes(q) ||
        member.role.toLowerCase().includes(q) ||
        member.affiliation.toLowerCase().includes(q) ||
        member.bio.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "All Domains" || member.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [coreTeamMembers, searchTerm, selectedCategory]);

  const filteredFacultyMentors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return INSTITUTIONAL_MENTORS.filter((m) => {
      const matchesSearch =
        q === "" ||
        m.name.toLowerCase().includes(q) ||
        m.qualifications.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.focus.toLowerCase().includes(q) ||
        m.dateOfJoining.includes(q);
      const matchesCategory =
        selectedCategory === "All Domains" || m.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const isFilteredView = searchTerm.trim() !== "" || selectedCategory !== "All Domains";

  const marqueeRow1 = useMemo(() => INSTITUTIONAL_MENTORS.slice(0, 12), []);
  const marqueeRow2 = useMemo(() => INSTITUTIONAL_MENTORS.slice(12), []);

  // Bidirectional GPU-smooth GSAP ScrollTrigger choreography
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
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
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
            { opacity: 0, x: -28 },
            {
              opacity: 1,
              x: 0,
              duration: 0.78,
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
            { opacity: 0, x: 28 },
            {
              opacity: 1,
              x: 0,
              duration: 0.78,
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

      const staggerGroups = gsap.utils.toArray<HTMLElement>("[data-mentor-stagger-group]");
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-mentor-stagger-item]");
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      const revealBlocks = gsap.utils.toArray<HTMLElement>("[data-mentor-reveal]");
      revealBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform",
            scrollTrigger: {
              trigger: block,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      const rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(rafId);
    }, directoryRef);

    return () => ctx.revert();
  }, [filteredMentors, filteredCoreTeam, filteredFacultyMentors]);

  return (
    <div ref={directoryRef} className="pt-24 sm:pt-28 pb-0 min-h-screen bg-slate-50 text-slate-800 overflow-x-hidden">
      {/* =========================================================================
          HERO & MASTHEAD SECTION
         ========================================================================= */}
      <section className="relative py-12 sm:py-16 overflow-hidden bg-gradient-to-b from-white via-slate-50/80 to-slate-50 border-b border-slate-200/80">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-5">
            <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/startups" className="hover:text-slate-900 transition-colors">Startups</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#772b38] font-semibold">Our Mentors</span>
          </div>

          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#772b38] mb-2">
              Official MIF – MAMCET Mentor Registry
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-display tracking-tight leading-tight">
              Leadership Council &amp;{" "}
              <span className="text-[#772b38]">Startup Mentors</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 mt-3.5 leading-relaxed font-normal">
              28 empaneled institutional patrons, academic directors, professors, and venture coordinators guiding MAMCET student innovators from ideation and prototype fabrication to seed grants.
            </p>
          </div>

          {/* Impact Metrics Row */}
          <div
            data-mentor-stagger-group
            className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 mt-8 pt-7 border-t border-slate-200/80"
          >
            <div
              data-mentor-stagger-item
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:-translate-y-0.5 hover:border-[#0f2c59]/30 transition-all"
            >
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">28</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Official MIF Mentors</div>
            </div>
            <div
              data-mentor-stagger-item
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:-translate-y-0.5 hover:border-[#772b38]/30 transition-all"
            >
              <div className="text-2xl sm:text-3xl font-black text-[#772b38] font-display">
                {totalGuidedCount.toLocaleString()}+
              </div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Innovators Guided</div>
            </div>
            <div
              data-mentor-stagger-item
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:-translate-y-0.5 hover:border-[#0f2c59]/30 transition-all"
            >
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">500+</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Years Combined Experience</div>
            </div>
            <div
              data-mentor-stagger-item
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:-translate-y-0.5 hover:border-blue-600/30 transition-all"
            >
              <div className="text-2xl sm:text-3xl font-black text-blue-700 font-display">₹15L</div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">MSME &amp; TANSEED Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SEARCH & FILTER CONTROLS
         ========================================================================= */}
      <section className="py-4 sm:py-5 bg-white border-b border-slate-200/80 sticky top-[56px] md:top-[84px] z-30 shadow-xs">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by mentor name, qualification (Ph.D., M.E.), or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-14 py-2 text-sm bg-slate-50 border-slate-200 focus:bg-white rounded-xl h-10"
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
          01. LEADERSHIP COUNCIL SHOWCASE (COMPACT & REFINED ALTERNATING CARDS)
         ========================================================================= */}
      {(filteredMentors.length > 0 || (filteredFacultyMentors.length === 0 && filteredCoreTeam.length === 0)) && (
        <section className="relative py-12 sm:py-16 bg-gradient-to-b from-[#071530] via-[#091c40] to-[#0c2450] overflow-hidden">
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
            {filteredMentors.length === 0 ? (
              <div className="text-center py-14 bg-white/5 rounded-2xl border border-white/15 p-8 text-white">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-white">No mentors found</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md mx-auto">
                  No mentor matches your current search or category filter.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("All Domains");
                  }}
                  className="mt-4 rounded-xl text-xs bg-white text-[#0f2c59] border-white hover:bg-slate-100 cursor-pointer"
                >
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <div className="space-y-5 sm:space-y-6">
                {filteredMentors.map((mentor, idx) => {
                  const isPhotoLeft = idx % 2 === 0;
                  const portraitPanelSide = isPhotoLeft ? "left" : "right";
                  const contentPanelSide = isPhotoLeft ? "right" : "left";

                  const cardThemeClass = isPhotoLeft
                    ? "bg-gradient-to-r from-[#091c3e] via-[#0d2858] to-[#133673] border border-slate-600/35 hover:border-sky-400/40 shadow-lg"
                    : "bg-gradient-to-r from-[#2c1221] via-[#1b1c40] to-[#0c2046] border border-slate-600/35 hover:border-rose-300/40 shadow-lg";

                  const imageEdgeBlendClass = isPhotoLeft
                    ? "bg-gradient-to-r from-transparent to-[#0c2653]"
                    : "bg-gradient-to-l from-transparent to-[#141f43]";

                  const imageBottomBlendClass = isPhotoLeft
                    ? "bg-gradient-to-t from-[#091c3e]/75 via-transparent to-transparent"
                    : "bg-gradient-to-t from-[#0c2046]/75 via-transparent to-transparent";

                  return (
                    <div
                      key={mentor.id}
                      data-mentor-row
                      className={`rounded-2xl ${cardThemeClass} overflow-hidden transition-colors duration-300 grid grid-cols-1 md:grid-cols-12 items-stretch group`}
                    >
                      <div
                        data-mentor-panel={portraitPanelSide}
                        className={`md:col-span-4 relative aspect-[4/3.8] md:aspect-auto md:min-h-[255px] overflow-hidden ${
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
                          } w-20 pointer-events-none ${imageEdgeBlendClass}`}
                        />
                        <div className={`absolute inset-0 pointer-events-none ${imageBottomBlendClass}`} />
                      </div>

                      <div
                        data-mentor-panel={contentPanelSide}
                        className={`md:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-center space-y-3 ${
                          isPhotoLeft ? "md:order-2" : "md:order-1"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div
                            className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                              isPhotoLeft ? "text-sky-300" : "text-rose-200"
                            }`}
                          >
                            {mentor.organization}
                          </div>

                          <h2 className="text-xl sm:text-2xl font-black !text-white font-display tracking-tight leading-snug">
                            {mentor.name}
                          </h2>

                          <div className="text-xs sm:text-sm font-bold text-slate-100">
                            {mentor.role}
                          </div>

                          {mentor.qualifications && (
                            <div className="text-xs font-medium text-slate-300">
                              {mentor.qualifications}
                            </div>
                          )}
                        </div>

                        {(mentor.experience || mentor.innovatorsGuided || mentor.dateOfJoining) && (
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                            {mentor.experience && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-sky-200">
                                <Briefcase className="w-3 h-3" />
                                <span>{mentor.experience} Experience</span>
                              </span>
                            )}
                            {typeof mentor.innovatorsGuided === "number" && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/25 text-emerald-200">
                                <Award className="w-3 h-3" />
                                <span>{mentor.innovatorsGuided} Innovators Guided</span>
                              </span>
                            )}
                            {mentor.dateOfJoining && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                                <Calendar className="w-3 h-3" />
                                <span>Joined {mentor.dateOfJoining}</span>
                              </span>
                            )}
                          </div>
                        )}

                        <p className="text-xs sm:text-sm leading-relaxed font-normal text-slate-200/90 max-w-2xl">
                          {mentor.bio}
                        </p>

                        <div className="pt-1 flex flex-wrap items-center gap-2.5">
                          <Link
                            href={`/contact?subject=${encodeURIComponent(`Request for Mentorship - ${mentor.name}`)}`}
                          >
                            <Button
                              size="sm"
                              className="bg-white hover:bg-slate-100 text-[#0f2c59] rounded-xl text-xs font-bold h-9 px-4 transition-colors shadow-xs cursor-pointer gap-1.5 border-0"
                            >
                              <span>Request for Mentorship</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </Link>

                          {mentor.linkedIn && (
                            <a
                              href={mentor.linkedIn}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-9 px-3.5 rounded-xl border border-white/20 bg-white/5 inline-flex items-center gap-1.5 text-xs font-semibold !text-slate-100 hover:bg-white/15 hover:border-white/35 transition-colors"
                              title="LinkedIn Profile"
                            >
                              <Linkedin className="w-3.5 h-3.5" />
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
          02. MIF MENTORSHIP FRAMEWORK (4 STRUCTURED PILLARS)
         ========================================================================= */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-200/80">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div data-mentor-reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              How MIF Mentorship Accelerates Ventures
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 font-normal">
              A structured four-pillar advisory cadence engineered to transition lab proofs-of-concept into commercially viable technology ventures.
            </p>
          </div>

          <div
            data-mentor-stagger-group
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <div
              data-mentor-stagger-item
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-[#772b38] border border-rose-200/80 flex items-center justify-center font-bold text-xs mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-1.5">
                Bi-Weekly Venture Diagnostics
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                1-on-1 problem-solution fit analysis, unit economics modeling, customer discovery interviews, and founder milestone tracking.
              </p>
            </div>

            <div
              data-mentor-stagger-item
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 border border-blue-200/80 flex items-center justify-center font-bold text-xs mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-1.5">
                Hardware &amp; Maker Labs Review
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Rapid prototyping guidance, multi-layer PCB layout inspection, 3D printing tolerances, and embedded IoT firmware optimization.
              </p>
            </div>

            <div
              data-mentor-stagger-item
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/80 flex items-center justify-center font-bold text-xs mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-1.5">
                Grant Proposal Clinics
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Line-by-line review of grant dossiers for StartupTN TANSEED (₹10L-₹15L) and MSME Idea Hackathon (₹15L) seed funding.
              </p>
            </div>

            <div
              data-mentor-stagger-item
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center font-bold text-xs mb-4">
                04
              </div>
              <h3 className="text-base font-bold text-slate-900 font-display mb-1.5">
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
          03. JOIN AS A MENTOR CTA BANNER
         ========================================================================= */}
      <section className="py-12 sm:py-14 bg-slate-50">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div
            data-mentor-reveal
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#071530] via-[#171226] to-[#0f2447] text-white p-7 sm:p-10 border border-slate-800 shadow-xl"
          >
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight leading-tight !text-white">
                Are You an Industry Leader or Serial Entrepreneur?
              </h2>

              <p className="text-sm !text-slate-200 mt-2.5 font-normal leading-relaxed">
                Join the MASTeR Incubation Foundation advisory council. Share your technical wisdom,
                review student prototypes, and mentor high-potential ventures across Central Tamil Nadu.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mt-6">
                <Link href="/contact?subject=Mentor+Empanelment+Application">
                  <Button
                    size="default"
                    className="bg-[#772b38] hover:bg-[#5e212b] text-white font-semibold rounded-xl h-10 px-5 text-xs sm:text-sm shadow-md cursor-pointer"
                  >
                    <span>Apply to Join as a Mentor</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/startups">
                  <Button
                    variant="outline"
                    size="default"
                    className="border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-xl h-10 px-5 text-xs sm:text-sm font-semibold cursor-pointer"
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
          04. OUR CORE TEAM (COMPACT ALTERNATING FULL-WIDTH CARDS)
         ========================================================================= */}
      {filteredCoreTeam.length > 0 && (
        <section className="relative py-12 sm:py-16 bg-gradient-to-b from-[#071530] via-[#091c40] to-[#0b2048] border-t border-white/10 overflow-hidden">
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
            <div data-mentor-reveal className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-black !text-white font-display tracking-tight">
                Our Core <span className="text-[#ff8097]">Team</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 font-normal leading-relaxed">
                Dedicated incubation management and technical coordination personnel guiding cohorts from intake to grant execution.
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6">
              {filteredCoreTeam.map((member, idx) => {
                const isPhotoLeft = idx % 2 === 0;
                const portraitPanelSide = isPhotoLeft ? "left" : "right";
                const contentPanelSide = isPhotoLeft ? "right" : "left";

                const cardThemeClass = isPhotoLeft
                  ? "bg-gradient-to-r from-[#091c3e] via-[#0d2858] to-[#133673] border border-slate-600/35 hover:border-sky-400/40 shadow-lg"
                  : "bg-gradient-to-r from-[#2c1221] via-[#1b1c40] to-[#0c2046] border border-slate-600/35 hover:border-rose-300/40 shadow-lg";

                const imageEdgeBlendClass = isPhotoLeft
                  ? "bg-gradient-to-r from-transparent to-[#0c2653]"
                  : "bg-gradient-to-l from-transparent to-[#141f43]";

                const imageBottomBlendClass = isPhotoLeft
                  ? "bg-gradient-to-t from-[#091c3e]/75 via-transparent to-transparent"
                  : "bg-gradient-to-t from-[#0c2046]/75 via-transparent to-transparent";

                return (
                  <div
                    key={member.id}
                    data-mentor-row
                    className={`rounded-2xl ${cardThemeClass} overflow-hidden transition-colors duration-300 grid grid-cols-1 md:grid-cols-12 items-stretch group`}
                  >
                    <div
                      data-mentor-panel={portraitPanelSide}
                      className={`md:col-span-4 relative aspect-[4/3.8] md:aspect-auto md:min-h-[255px] overflow-hidden ${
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
                        } w-20 pointer-events-none ${imageEdgeBlendClass}`}
                      />
                      <div className={`absolute inset-0 pointer-events-none ${imageBottomBlendClass}`} />
                    </div>

                    <div
                      data-mentor-panel={contentPanelSide}
                      className={`md:col-span-8 p-5 sm:p-6 lg:p-7 flex flex-col justify-center space-y-3 ${
                        isPhotoLeft ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div
                          className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                            isPhotoLeft ? "text-sky-300" : "text-rose-200"
                          }`}
                        >
                          {member.affiliation}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black !text-white font-display tracking-tight leading-snug">
                          {member.name}
                        </h3>

                        <div className="text-xs sm:text-sm font-bold text-slate-100">
                          {member.role}
                        </div>

                        <div className="text-xs font-medium text-slate-300">
                          {member.qualifications}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-sky-200">
                          <Briefcase className="w-3 h-3" />
                          <span>{member.experience} Experience</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/25 text-emerald-200">
                          <Award className="w-3 h-3" />
                          <span>{member.innovatorsGuided} Innovators Guided</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300">
                          <Calendar className="w-3 h-3" />
                          <span>Joined {member.dateOfJoining}</span>
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed font-normal text-slate-200/90 max-w-2xl">
                        {member.bio}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5 text-xs font-medium text-slate-200">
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

                      <div className="pt-1">
                        <Link
                          href={`/contact?subject=${encodeURIComponent(`Request for Mentorship - ${member.name}`)}`}
                        >
                          <Button
                            size="sm"
                            className="bg-white hover:bg-slate-100 text-[#0f2c59] rounded-xl text-xs font-bold h-9 px-4 transition-colors shadow-xs cursor-pointer gap-1.5 border-0"
                          >
                            <span>Request for Mentorship</span>
                            <ArrowRight className="w-3.5 h-3.5" />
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
      )}

      {/* =========================================================================
          05. INSTITUTIONAL MENTOR PANEL (RUNNING MARQUEE DIRECTLY ABOVE FOOTER)
         ========================================================================= */}
      <section className="relative py-14 sm:py-18 bg-gradient-to-b from-[#081736] to-[#071426] border-t border-white/10 border-b border-slate-800/80 overflow-hidden">
        <div
          data-mentor-reveal
          className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center mb-9 sm:mb-11"
        >
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300 mb-2">
            MAMCET Academic &amp; Research Mentors ({INSTITUTIONAL_MENTORS.length} Empaneled Faculty)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black !text-white font-display tracking-tight">
            Institutional <span className="text-sky-300">Mentor Panel</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl mx-auto font-normal leading-relaxed">
            Academic principals, founders, professors, and faculty mentors guiding MAMCET innovators. Click any mentor card to inspect full credentials or book a mentorship session.
          </p>
        </div>

        <div data-mentor-reveal className="relative z-10">
          {isFilteredView ? (
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              {filteredFacultyMentors.length === 0 ? (
                <div className="text-center py-8 rounded-2xl bg-white/5 border border-white/10 text-slate-300 text-xs sm:text-sm">
                  No institutional panel mentors matched &ldquo;{searchTerm || selectedCategory}&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredFacultyMentors.map((mentor) => (
                    <FacultyMarqueeCard
                      key={mentor.id}
                      mentor={mentor}
                      compact
                      onSelect={setSelectedPanelMentor}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="relative w-full space-y-5 sm:space-y-6 overflow-hidden group/marquee">
              {/* Soft Left & Right Edge Fade Masks */}
              <div className="absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#07152e] via-[#07152e]/85 to-transparent z-20 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#07152e] via-[#07152e]/85 to-transparent z-20 pointer-events-none" />

              {/* Row 1: Flowing Left -> Right */}
              <div className="flex w-max gap-4 sm:gap-5 animate-marquee-ltr-slow group-hover/marquee:[animation-play-state:paused]">
                {[...marqueeRow1, ...marqueeRow1].map((mentor, idx) => (
                  <FacultyMarqueeCard
                    key={`mr1-${mentor.id}-${idx}`}
                    mentor={mentor}
                    onSelect={setSelectedPanelMentor}
                  />
                ))}
              </div>

              {/* Row 2: Flowing Right -> Left */}
              <div className="flex w-max gap-4 sm:gap-5 animate-marquee-rtl-slow group-hover/marquee:[animation-play-state:paused]">
                {[...marqueeRow2, ...marqueeRow2].map((mentor, idx) => (
                  <FacultyMarqueeCard
                    key={`mr2-${mentor.id}-${idx}`}
                    mentor={mentor}
                    onSelect={setSelectedPanelMentor}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          MENTOR CREDENTIAL PROFILE MODAL
         ========================================================================= */}
      {selectedPanelMentor && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4"
          onClick={() => setSelectedPanelMentor(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-[#0c1d3d] border border-slate-700/80 text-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center gap-4 p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-[#091c3e] via-[#0f2c59] to-[#271528]">
              <button
                type="button"
                aria-label="Close mentor details"
                onClick={() => setSelectedPanelMentor(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-white/20 bg-[#102954] shrink-0 flex items-center justify-center">
                {selectedPanelMentor.image ? (
                  <img
                    src={selectedPanelMentor.image}
                    alt={selectedPanelMentor.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="text-xl font-black text-white font-display">
                    {getInitials(selectedPanelMentor.name)}
                  </span>
                )}
              </div>

              <div className="min-w-0 pr-8">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-sky-300">
                  {selectedPanelMentor.role}
                </div>
                <h3 className="text-lg sm:text-xl font-black !text-white font-display leading-snug">
                  {selectedPanelMentor.name}
                </h3>
                <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                  <GraduationCap className="w-3.5 h-3.5 text-rose-300 shrink-0" />
                  <span>{selectedPanelMentor.qualifications}</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Experience
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {selectedPanelMentor.experience}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Guided
                  </div>
                  <div className="text-sm font-bold text-emerald-300 mt-0.5">
                    {selectedPanelMentor.innovatorsGuided} Innovators
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Date Joined
                  </div>
                  <div className="text-sm font-bold text-sky-200 mt-0.5">
                    {selectedPanelMentor.dateOfJoining}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Mentorship Focus · {selectedPanelMentor.category}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedPanelMentor.focus}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedPanelMentor(null)}
                  className="border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs h-9 px-4 cursor-pointer"
                >
                  Close
                </Button>
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Request for Mentorship - ${selectedPanelMentor.name}`
                  )}`}
                >
                  <Button className="bg-white hover:bg-slate-100 text-[#0f2c59] font-bold rounded-xl text-xs h-9 px-4 gap-1.5 cursor-pointer">
                    <span>Request for Mentorship</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
