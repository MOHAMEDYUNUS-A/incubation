"use client";

import React, { useState } from "react";
import { X, MapPin } from "lucide-react";
import { useSiteContent } from "@/context/ContentContext";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "facilities" | "labs" | "team" | "events";
  categoryLabel: string;
  image: string;
  caption: string;
  location: string;
}

const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g-ciic-signing",
    title: "MIF & CIIC Co-Incubation Agreement Signing",
    category: "events",
    categoryLabel: "Partnership Signing",
    image: "/images/ciic/sign-document-ciic-and-mif.jpeg",
    caption: "Signing of the Co-Incubation Agreement between MASTeR Incubation Foundation (MIF) and Crescent Innovation Incubation Council (CIIC).",
    location: "MIF & CIIC Strategic Partnership Ceremony",
  },
  {
    id: "g-ciic-delegation",
    title: "MIF & CIIC Leadership Collaboration Exchange",
    category: "events",
    categoryLabel: "Ecosystem Collaboration",
    image: "/images/ciic/ciic-images.jpeg",
    caption: "Strengthening our innovation and entrepreneurship ecosystem through knowledge exchange and stronger industry connections.",
    location: "CIIC Innovation Ecosystem",
  },
  {
    id: "g-ciic-mou",
    title: "MIF & CIIC Co-Incubation MoU Exchange",
    category: "events",
    categoryLabel: "MoU Exchange",
    image: "/images/ciic/ciic-mou.jpeg",
    caption: "Formal exchange of the Co-Incubation Agreement, marking an important step towards building a thriving startup ecosystem.",
    location: "Co-Incubation Partner Secretariat",
  },
  {
    id: "g1",
    title: "MASTeR Incubation Centre Facility",
    category: "facilities",
    categoryLabel: "Incubation Facility",
    image: "/images/incubation/infrastructure.jpeg",
    caption: "Official institutional incubator hub at MAMCET campus, recognised under StartupTN and MSME.",
    location: "Campus Central Wing, Siruganur",
  },
  {
    id: "g-campus-facade",
    title: "M.A.M. College of Engineering Institutional Campus",
    category: "facilities",
    categoryLabel: "Host Institution Campus",
    image: "/images/incubation/mamcet-main-campus.jpg",
    caption: "Iconic colonial architectural facade and central academic grounds hosting high-tech innovation labs and MASTeR Incubation Foundation.",
    location: "MAMCET Campus, Siruganur, Trichy",
  },
  {
    id: "g2",
    title: "Plug-and-Play Startup Workspace",
    category: "facilities",
    categoryLabel: "Co-Working Hub",
    image: "/images/incubation/incubation-workspace.jpeg",
    caption: "Fully furnished ergonomic founder desks with gigabit Wi-Fi and collaboration marker pods.",
    location: "MIF Workstation Floor",
  },
  {
    id: "g3",
    title: "Multidisciplinary Seminar & Mentoring Auditorium",
    category: "events",
    categoryLabel: "Seminar Auditorium",
    image: "/images/incubation/image-3.jpeg",
    caption: "Allotted 4,000 sq. ft. facility with 15+ resident desks and 15-seater boardroom hosting startup cohorts and investor roundtables.",
    location: "Host Institution Incubation Wing",
  },
  {
    id: "g4",
    title: "Hands-on IoT & Sensor Test Bench",
    category: "labs",
    categoryLabel: "Hardware Makerspace",
    image: "/images/incubation/img-54.jpeg",
    caption: "Precision benchtop oscilloscopes, signal generators, and embedded test jigs for IoT validation.",
    location: "MIF Prototyping Lab",
  },
  {
    id: "g5",
    title: "MASTeR Incubation Innovators & Mentors",
    category: "team",
    categoryLabel: "Foundation Leadership",
    image: "/images/incubation/main-student-hero-section.jpeg",
    caption: "Dedicated faculty mentors, innovation directors, and entrepreneurship coordinators advancing campus ventures.",
    location: "MAMCET Trichy",
  },
  {
    id: "g6",
    title: "Electronic Telemetry & Circuit Prototyping",
    category: "labs",
    categoryLabel: "Electronics Lab",
    image: "/images/incubation/img-21.jpeg",
    caption: "Hardware workstations for custom PCB design, SMD assembly, and power supply calibration.",
    location: "Hardware Testing Bay 2",
  },
  {
    id: "g7",
    title: "Microcontroller Slicing & Firmware Debug",
    category: "labs",
    categoryLabel: "Firmware Station",
    image: "/images/incubation/img-23.jpeg",
    caption: "High-performance workstations for firmware compilation, logic analysis, and wireless telemetry.",
    location: "IoT Workbench",
  },
  {
    id: "g-student-prototyping",
    title: "Interdisciplinary Student Innovation Bay",
    category: "labs",
    categoryLabel: "Prototyping Lab",
    image: "/images/incubation/hero-1.jpeg",
    caption: "Undergraduate and postgraduate innovators building working proof-of-concept prototypes for deep-tech and agritech challenges.",
    location: "Student Innovation Studio",
  },
  {
    id: "g9",
    title: "Startup Orientation & Ideation Workshop",
    category: "events",
    categoryLabel: "Ecosystem Event",
    image: "/images/incubation/img-32.jpeg",
    caption: "Interactive founder sprint introducing lean canvas modeling and design thinking to students.",
    location: "Auditorium Hall B",
  },
  {
    id: "g10",
    title: "Collaborative Cohort Ideation Session",
    category: "events",
    categoryLabel: "Ideation Bootcamp",
    image: "/images/incubation/img-33.jpeg",
    caption: "Interdisciplinary team brainstorming solving Tier-2/3 agricultural, energy, and medical problems.",
    location: "Seminar Room 3",
  },
  {
    id: "g11",
    title: "Founder Mentorship & Technical Review",
    category: "events",
    categoryLabel: "Mentoring Session",
    image: "/images/incubation/img-43.jpeg",
    caption: "One-on-one technology readiness level (TRL) evaluation with senior academic and industry advisors.",
    location: "Conference Boardroom",
  },
  {
    id: "g12",
    title: "Hardware Prototyping Showcase",
    category: "labs",
    categoryLabel: "Demo Bay",
    image: "/images/incubation/image43.jpeg",
    caption: "Student and faculty innovators demonstrating functional prototypes to institutional evaluators.",
    location: "Demo Laboratory",
  },
  {
    id: "g-expo-showcase",
    title: "Student Project & Startup Prototype Exhibition",
    category: "events",
    categoryLabel: "Innovation Showcase",
    image: "/images/gallery/gallery-1.jpeg",
    caption: "Student startup teams presenting working hardware and safety monitoring prototypes during the campus evaluation showcase.",
    location: "MAMCET Exhibition Hall",
  },
  {
    id: "g-ev-battery-demo",
    title: "AI-Based EV Battery Thermal Runaway Prediction Demo",
    category: "events",
    categoryLabel: "Prototype Evaluation",
    image: "/images/gallery/gallery-2.jpeg",
    caption: "Student innovators pitching their AI-based EV battery thermal runaway prediction and auto-protection prototype to technical evaluators.",
    location: "MIF Innovation Showcase",
  },
  {
    id: "g-computer-lab",
    title: "Computer Science & Computing Laboratory",
    category: "labs",
    categoryLabel: "Computer Lab",
    image: "/images/labs/computer-lab.jpg",
    caption: "Dedicated computing workstations supporting AI, software engineering, and digital prototyping.",
    location: "Computer Science Block, MAMCET",
  },
  {
    id: "g-it-lab",
    title: "IT Software Engineering & Network Studio",
    category: "labs",
    categoryLabel: "IT Lab",
    image: "/images/labs/it-lab.jpeg",
    caption: "Modular developer pods powering full-stack SaaS and enterprise cloud product builds.",
    location: "IT Laboratory Wing, MAMCET",
  },
  {
    id: "g-ece-lab",
    title: "ECE Embedded Systems & Computing Lab",
    category: "labs",
    categoryLabel: "ECE Lab",
    image: "/images/labs/ece-lab.jpeg",
    caption: "Students building embedded firmware, signal processing, and VLSI prototypes.",
    location: "ECE Laboratory, MAMCET",
  },
  {
    id: "g-eee-lab",
    title: "EEE Electrical Machines & Power Testing Bench",
    category: "labs",
    categoryLabel: "EEE Lab",
    image: "/images/labs/eee-lab.jpeg",
    caption: "Guided power systems calibration and energy hardware validation.",
    location: "EEE Laboratory, MAMCET",
  },
  {
    id: "g-mechanical-lab",
    title: "Mechanical Engineering & NDT Testing Lab",
    category: "labs",
    categoryLabel: "Mechanical Lab",
    image: "/images/labs/mechanical-lab.jpeg",
    caption: "Hands-on material inspection, non-destructive testing, and mechanical fabrication.",
    location: "Mechanical Lab, MAMCET",
  },
];

export default function CampusPhotoGallery() {
  const { content } = useSiteContent();
  const rawPhotos: GalleryPhoto[] = (content?.gallery as GalleryPhoto[]) || DEFAULT_GALLERY_PHOTOS;
  // Strictly filter out any flyers, promotional team posters or faculty headshot cards from the campus moments reel
  const filteredPhotos = rawPhotos.filter(
    (p) =>
      !p.image.includes("team-of-incubation") &&
      !p.image.includes("santhosh") &&
      !p.image.includes("hemalatha") &&
      !p.image.includes("flyer") &&
      p.category !== "team"
  );
  // Ensure the iconic MAMCET campus building is always present at the front of the gallery reel
  const hasCampus = filteredPhotos.some((p) => p.image.includes("mamcet-main-campus"));
  const photos: GalleryPhoto[] = hasCampus
    ? filteredPhotos
    : [
        {
          id: "g-campus-facade",
          title: "M.A.M. College of Engineering Institutional Campus",
          category: "facilities" as const,
          categoryLabel: "Host Institution Campus",
          image: "/images/incubation/mamcet-main-campus.jpg",
          caption: "Iconic colonial architectural facade and central academic grounds hosting high-tech innovation labs and MASTeR Incubation Foundation.",
          location: "MAMCET Campus, Siruganur, Trichy",
        },
        ...filteredPhotos,
      ];

  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  // Divide photos into two rows for the dual-running continuous marquee effect
  const row1 = photos.slice(0, Math.ceil(photos.length / 2));
  const row2 = photos.slice(Math.ceil(photos.length / 2));

  return (
    <section id="gallery" className="pt-20 sm:pt-28 pb-10 sm:pb-14 bg-white relative overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 mb-10 text-center">
        {/* Header - Moments That Matter (Matching Image 1 Styling) */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal text-slate-900 tracking-tight">
          Moments That Matter
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2.5 font-normal max-w-2xl mx-auto">
          Snapshots of student breakthroughs, prototype fabrication, hackathons, and seed grant mentoring on the MAMCET Siruganur campus.
        </p>
      </div>

      {/* Running Left to Right Dual Continuous Marquee Reel */}
      <div className="relative w-full space-y-6 overflow-hidden">
          {/* Soft edge gradient fades */}
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          {/* Row 1: Flowing Left to Right */}
          <div className="flex w-max gap-6 animate-marquee-ltr hover:[animation-play-state:paused]">
            {[...row1, ...row1].map((photo, idx) => (
              <div
                key={`r1-${idx}`}
                onClick={() => setSelectedPhoto(photo)}
                className="cursor-pointer group relative w-72 sm:w-80 md:w-96 aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#772b38] transition-all duration-300 shrink-0 bg-slate-100"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          {/* Row 2: Flowing Left to Right at Gentle Pace */}
          <div className="flex w-max gap-6 animate-marquee-ltr-slow hover:[animation-play-state:paused]">
            {[...row2, ...row2].map((photo, idx) => (
              <div
                key={`r2-${idx}`}
                onClick={() => setSelectedPhoto(photo)}
                className="cursor-pointer group relative w-72 sm:w-80 md:w-96 aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#772b38] transition-all duration-300 shrink-0 bg-slate-100"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

      {/* Lightbox High-Resolution Full Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 flex items-center justify-center transition-colors shadow-lg"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8 bg-white border-t border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold uppercase tracking-wider">
                  {selectedPhoto.categoryLabel}
                </span>
                <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-600" />
                  {selectedPhoto.location}
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-900 font-display mb-2">
                {selectedPhoto.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed font-normal">
                {selectedPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
