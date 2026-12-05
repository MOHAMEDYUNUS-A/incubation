"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FACILITIES_DATA } from "@/lib/db/mockData";
import { Check, ArrowUpRight, Maximize2, X, Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealLeft, RevealRight, FadeUp, XYZCard } from "@/components/animations/LightAnimations";

interface LabPhotoItem {
  id: string;
  title: string;
  lab: "Computer Lab" | "IT Lab" | "ECE Lab" | "EEE Lab" | "Mechanical Lab";
  image: string;
  caption: string;
}

const LAB_PHOTOS: LabPhotoItem[] = [
  {
    id: "lab-comp-1",
    title: "Computer Lab — Main Workstation Floor",
    lab: "Computer Lab",
    image: "/images/labs/computer-lab.jpg",
    caption: "Multi-row desktop computing facility supporting student prototyping, coding sprints, and technical assessments.",
  },
  {
    id: "lab-comp-2",
    title: "Computer Lab — Bay View",
    lab: "Computer Lab",
    image: "/images/labs/computer-lab-1.jpg",
    caption: "Dedicated software engineering terminals available for pre-incubated student founders.",
  },
  {
    id: "lab-comp-3",
    title: "Computer Lab — Systems Cluster",
    lab: "Computer Lab",
    image: "/images/labs/computer-lab-2.jpg",
    caption: "Extended computing workstations for data analytics, simulation, and collaborative development.",
  },
  {
    id: "lab-it-1",
    title: "IT Lab — Software Development Studio",
    lab: "IT Lab",
    image: "/images/labs/it-lab.jpeg",
    caption: "Ergonomic modular developer desks supporting full-stack product builds and cloud deployments.",
  },
  {
    id: "lab-it-2",
    title: "IT Lab — Programming Workstations",
    lab: "IT Lab",
    image: "/images/labs/it-lab-1.jpeg",
    caption: "Structured Information Technology lab bays equipped with networked workstations.",
  },
  {
    id: "lab-it-3",
    title: "IT Lab — Collaborative Systems Floor",
    lab: "IT Lab",
    image: "/images/labs/it-lab-2.jpeg",
    caption: "Clean, glass-partitioned computing lab hosting IT startup sprints and team debugging.",
  },
  {
    id: "lab-ece-1",
    title: "ECE Lab — Computing & Embedded Systems",
    lab: "ECE Lab",
    image: "/images/labs/ece-lab.jpeg",
    caption: "Students conducting embedded firmware, simulation, and electronics design sessions in the ECE laboratory.",
  },
  {
    id: "lab-eee-1",
    title: "EEE Lab — Electrical Machines & Metering",
    lab: "EEE Lab",
    image: "/images/labs/eee-lab.jpeg",
    caption: "Faculty-guided electrical testing bench with precision meters and load calibration setups.",
  },
  {
    id: "lab-eee-2",
    title: "EEE Lab — Power Systems & Testing Bay",
    lab: "EEE Lab",
    image: "/images/labs/eee-lab-1.jpeg",
    caption: "Electrical & Electronics Engineering laboratory supporting energy and hardware prototype testing.",
  },
  {
    id: "lab-mech-1",
    title: "Mechanical Lab — Non-Destructive Testing",
    lab: "Mechanical Lab",
    image: "/images/labs/mechanical-lab.jpeg",
    caption: "Student engineers executing hands-on mechanical inspection and material testing procedures.",
  },
  {
    id: "lab-mech-2",
    title: "Mechanical Lab — Engineering Workshop",
    lab: "Mechanical Lab",
    image: "/images/labs/mechanical-lab-1.jpeg",
    caption: "Mechanical testing and CAD-backed hardware prototyping support bay.",
  },
];

const LAB_FILTERS = ["All Labs", "Computer Lab", "IT Lab", "ECE Lab", "EEE Lab", "Mechanical Lab"] as const;

export default function Facilities() {
  const [activeLabFilter, setActiveLabFilter] = useState<(typeof LAB_FILTERS)[number]>("All Labs");
  const [selectedPhoto, setSelectedPhoto] = useState<LabPhotoItem | null>(null);

  const visibleLabPhotos =
    activeLabFilter === "All Labs"
      ? LAB_PHOTOS
      : LAB_PHOTOS.filter((p) => p.lab === activeLabFilter);

  return (
    <section id="facilities" className="py-20 sm:py-24 bg-slate-50 relative">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <RevealLeft>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 font-display tracking-tight">
                World-Class Engineering &amp; Prototyping Facilities
              </h2>
              <p className="text-base sm:text-lg text-slate-700 mt-2 max-w-2xl font-normal">
                Equipped with precision testing benches, rapid 3D fabrication printers, departmental laboratories, and collaborative ideation pods at MAMCET campus, Siruganur, Trichy.
              </p>
            </RevealLeft>
            <RevealRight>
              <Link href="/apply">
                <Button variant="outline" className="border-slate-300 hover:bg-white text-slate-800 font-bold text-sm h-11 px-5 gap-2 shadow-xs">
                  <span>Book Lab Access</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            </RevealRight>
          </div>

          {/* Core & Departmental Facility Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FACILITIES_DATA.map((fac, idx) => {
              const Wrapper = idx % 2 === 0 ? RevealLeft : RevealRight;
              return (
                <Wrapper key={fac.id} delay={(idx % 2) * 0.08}>
                  <XYZCard depth={10}>
                    <div className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col justify-between h-full">
                      <div>
                        <div className="h-64 relative overflow-hidden bg-slate-100">
                          <img
                            src={fac.image}
                            alt={fac.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-blue-900 border border-white shadow-xs">
                              {fac.category}
                            </span>
                          </div>
                          <div className="absolute bottom-4 left-5 right-5 text-white">
                            <span className="text-xs text-red-400 font-semibold uppercase tracking-wider block">
                              Capacity: {fac.capacity}
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-bold font-display mt-0.5">{fac.name}</h3>
                          </div>
                        </div>

                        <div className="p-7">
                          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6 font-normal">
                            {fac.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-7 pb-7 pt-4 border-t border-slate-100 bg-slate-50/50">
                        <div className="grid grid-cols-2 gap-2.5">
                          {fac.specs.map((sp, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-800 font-medium">
                              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                              <span className="truncate">{sp}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </XYZCard>
                </Wrapper>
              );
            })}
          </div>
        </div>

        {/* ================= Campus Departmental Laboratory Photo Gallery ================= */}
        <div id="lab-gallery" className="pt-8 border-t border-slate-200/80 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <FadeUp className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f2c59]/10 border border-[#0f2c59]/20 text-[#0f2c59] text-xs font-black uppercase tracking-wider">
                <Microscope className="w-3.5 h-3.5 text-[#772b38]" />
                <span>Campus Laboratories Showcase</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-slate-900 font-display tracking-tight">
                Departmental Engineering Laboratories
              </h3>
              <p className="text-sm sm:text-base text-slate-600 font-normal">
                Real laboratory views across Computer Science, IT, ECE, EEE, and Mechanical engineering bays supporting student innovators at MAMCET.
              </p>
            </FadeUp>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {LAB_FILTERS.map((filter) => {
                const active = activeLabFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveLabFilter(filter)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? "bg-[#0f2c59] text-white border-[#0f2c59] shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-[#772b38]/40 hover:text-[#772b38]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleLabPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedPhoto(photo);
                }}
                className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#772b38]/50 transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0f2c59] text-[11px] font-extrabold shadow-xs">
                    {photo.lab}
                  </span>
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-slate-950/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="p-5 space-y-1.5 flex-1">
                  <h4 className="text-base font-bold text-slate-900 font-display group-hover:text-[#772b38] transition-colors">
                    {photo.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Lab Photo Inspection */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 p-4 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#772b38] block">
                  {selectedPhoto.lab}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                  {selectedPhoto.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                aria-label="Close Lab Photo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-slate-100 max-h-[70vh] flex items-center justify-center">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="w-full max-h-[70vh] object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-600">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
