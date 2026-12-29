"use client";

import React, { useState } from "react";
import {
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  Maximize2,
  X,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealLeft, RevealRight, XYZCard } from "@/components/animations/LightAnimations";

const BROCHURE_PDF_PATH = "/brochure/MASTeR-Incubation-Foundation-Brochure.pdf";
const BROCHURE_DOWNLOAD_FILENAME = "MASTeR-Incubation-Foundation-Brochure.pdf";

const BROCHURE_PAGES = [
  {
    id: 1,
    label: "Page 1 · Overview & Services",
    image: "/images/brochure-page-1.jpg",
    alt: "MASTeR Incubation Foundation Official Brochure Page 1 — Overview, Services and Contacts",
  },
  {
    id: 2,
    label: "Page 2 · Strengths & Focus Areas",
    image: "/images/brochure-page-2.jpg",
    alt: "MASTeR Incubation Foundation Official Brochure Page 2 — About Us, Strengths and Focus Areas",
  },
];

const BROCHURE_HIGHLIGHTS = [
  "StartupTN Recognised Pre-Incubation Centre & Section 8 Profile",
  "Ministry of MSME Approved Host Institution (HI) Grant Pathways",
  "6 Core Pre-Incubation Services & Prototyping Infrastructure",
  "5 Priority Focus Areas under Rural Technology & Renewable Energy",
];

export default function BrochureOverviewSection() {
  const [activePage, setActivePage] = useState<number>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentPage = BROCHURE_PAGES.find((p) => p.id === activePage) || BROCHURE_PAGES[0];

  return (
    <section
      id="brochure"
      className="py-20 sm:py-28 bg-white relative overflow-hidden border-t border-slate-200/80"
    >
      {/* Subtle Ambient Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(219,234,254,0.45),transparent_70%)] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[radial-gradient(circle,rgba(255,228,230,0.35),transparent_70%)] rounded-full pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="rounded-3xl bg-gradient-to-br from-slate-50 via-white to-blue-50/40 border border-slate-200/90 shadow-xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Brochure Overview & Download Actions */}
            <RevealLeft className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0f2c59]/10 border border-[#0f2c59]/20 text-[#0f2c59] text-xs font-black uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 text-[#772b38]" />
                <span>Official Institutional Brochure</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-display tracking-tight leading-[1.12]">
                Pre-Incubation Centre <br className="hidden sm:inline" />
                <span className="text-[#0f2c59]">Overview &amp; Brochure</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                Explore the complete institutional profile of{" "}
                <strong className="text-slate-900 font-bold">
                  MAST<span className="text-[#772b38] lowercase">e</span>R Incubation Foundation (MIF)
                </strong>
                , a Section 8 not-for-profit{" "}
                <strong className="text-[#0f2c59] font-bold">Pre-Incubation Centre</strong> at{" "}
                <strong className="text-slate-900 font-bold">
                  M.A.M. College of Engineering and Technology (MAMCET)
                </strong>
                , recognised by <strong className="text-[#0f2c59] font-bold">StartupTN</strong> and approved by the{" "}
                <strong className="text-[#772b38] font-bold">Ministry of MSME</strong> as a Host Institution (HI).
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {BROCHURE_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#772b38] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-800 font-semibold leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Download & Preview CTAs (Desktop + Mobile Reliable) */}
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={BROCHURE_PDF_PATH}
                  download={BROCHURE_DOWNLOAD_FILENAME}
                  className="inline-flex"
                >
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#772b38] hover:bg-[#5e212b] text-white font-extrabold text-sm px-7 h-12 rounded-xl shadow-lg shadow-[#772b38]/25 gap-2 cursor-pointer transition-all hover:scale-[1.02]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Brochure</span>
                  </Button>
                </a>

                <a
                  href={BROCHURE_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-slate-300 bg-white hover:bg-slate-50 text-[#0f2c59] font-bold text-sm px-6 h-12 rounded-xl gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#772b38]" />
                    <span>Open PDF in Browser</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </Button>
                </a>
              </div>

              <p className="text-[11px] text-slate-500 font-medium">
                Format: High-resolution multi-page PDF · Printable A4 Tri-Fold Brochure
              </p>
            </RevealLeft>

            {/* Right Column: Interactive 2-Page Brochure Preview */}
            <RevealRight className="lg:col-span-6 space-y-4">
              {/* Page Selector Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80 gap-1">
                  {BROCHURE_PAGES.map((page) => {
                    const active = activePage === page.id;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => setActivePage(page.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#0f2c59] text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                        }`}
                      >
                        {page.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f2c59] hover:text-[#772b38] transition-colors cursor-pointer px-2.5 py-1.5 rounded-lg hover:bg-slate-100"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge Preview</span>
                </button>
              </div>

              <XYZCard depth={8}>
                <div
                  onClick={() => setLightboxOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
                  }}
                  aria-label="Enlarge Official MIF Brochure Preview"
                  className="rounded-2xl overflow-hidden border-2 border-slate-200 bg-white shadow-lg group relative cursor-pointer"
                >
                  <img
                    src={currentPage.image}
                    alt={currentPage.alt}
                    className="w-full h-auto aspect-[2340/1655] object-contain bg-white group-hover:scale-[1.015] transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3 text-[#ff8097]" />
                    <span>Click to Zoom</span>
                  </div>
                </div>
              </XYZCard>
            </RevealRight>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Brochure Inspection */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Brochure Preview Modal"
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 p-3 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                {BROCHURE_PAGES.map((page) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => setActivePage(page.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activePage === page.id
                        ? "bg-[#0f2c59] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {page.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={BROCHURE_PDF_PATH}
                  download={BROCHURE_DOWNLOAD_FILENAME}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#772b38] hover:bg-[#5e212b] text-white text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                  aria-label="Close Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 max-h-[75vh] overflow-y-auto">
              <img
                src={currentPage.image}
                alt={currentPage.alt}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
