"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  Sparkles,
  ArrowRight,
  Lightbulb,
  FlaskConical,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  RevealLeft,
  RevealRight,
  FadeUp,
  StaggerContainer,
  StaggerItem,
  XYZCard,
} from "@/components/animations/LightAnimations";

const ACCREDITED_LOGOS = [
  {
    name: "M.A.M. College of Engineering & Technology (MAMCET)",
    src: "/logos/mamcet-logo.png",
    height: "h-9 sm:h-12 md:h-14",
  },
  {
    name: "Crescent Innovation Incubation Council (CIIC)",
    src: "/logos/ciic-logo.jpeg",
    height: "h-9 sm:h-12 md:h-14",
  },
  {
    name: "All India Council for Technical Education (AICTE)",
    src: "/logos/aicte-logo.png",
    height: "h-9 sm:h-12 md:h-14",
  },
  {
    name: "Institution's Innovation Council (Ministry of Education)",
    src: "/logos/iic-logo.png",
    height: "h-9 sm:h-12 md:h-14",
  },
  {
    name: "National Board of Accreditation (NBA)",
    src: "/logos/nba-logo.png",
    height: "h-9 sm:h-12 md:h-14",
  },
];

export default function WelcomeSection() {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Subtle Ambient Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-100/30 rounded-full blur-3xl -z-10" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ================= Accredited Institutional Logos Strip ================= */}
        <div className="flex justify-center mb-14">
          <div className="w-full max-w-6xl px-4 sm:px-8 py-3.5 sm:py-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-6 overflow-hidden">
            <div className="flex items-center justify-between w-full lg:w-auto gap-2 shrink-0">
              <span className="text-[11px] sm:text-xs font-black text-[#0f2c59] uppercase tracking-wider whitespace-nowrap">
                Accredited Institutional Ecosystem:
              </span>
            </div>

            {/* Mobile Running Marquee View (sm:hidden) */}
            <div className="sm:hidden w-full overflow-hidden relative py-1">
              <div className="flex items-center gap-6 w-max animate-marquee-ltr">
                {[...ACCREDITED_LOGOS, ...ACCREDITED_LOGOS, ...ACCREDITED_LOGOS].map((logo, idx) => (
                  <div
                    key={idx}
                    className="shrink-0 flex items-center px-2"
                    title={logo.name}
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="h-9 w-auto object-contain drop-shadow-2xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tablet & Desktop Static Row View (hidden sm:flex) */}
            <div className="hidden sm:flex items-center justify-end gap-5 md:gap-8 w-full lg:w-auto py-1">
              {ACCREDITED_LOGOS.map((logo, idx) => (
                <React.Fragment key={logo.name}>
                  {idx > 0 && <div className="h-7 w-px bg-slate-200 shrink-0" />}
                  <div
                    className="shrink-0 flex items-center hover:scale-105 transition-transform"
                    title={logo.name}
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className={`${logo.height} w-auto object-contain drop-shadow-2xs`}
                    />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* ================= Strategic Co-Incubation Feature Spotlight ================= */}
        <div className="w-full max-w-6xl mx-auto mb-14">
          <div className="rounded-3xl bg-gradient-to-r from-[#0f2c59] via-[#153a6f] to-[#772b38] text-white p-5 sm:p-7 md:p-8 shadow-xl border border-white/15 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-bl-full pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
                <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-2xl bg-white p-2 shadow-lg shrink-0 flex items-center justify-center border border-white/70">
                  <img
                    src="/logos/ciic-logo.jpeg"
                    alt="Crescent Innovation Incubation Council (CIIC)"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#ff8097] text-xs font-black uppercase tracking-wider">
                    <span>🤝 Co-Incubation Agreement Signed</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white font-display tracking-tight">
                    Building Partnerships. Creating Opportunities!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 max-w-2xl font-normal leading-relaxed">
                    MASTeR Incubation Foundation (MIF), M.A.M. College of Engineering and Technology, has signed a milestone Co-Incubation Agreement with Crescent Innovation Incubation Council (CIIC) to accelerate startup scaling, knowledge exchange, and industrial connections.
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center w-full lg:w-auto justify-center">
                <Link href="/about#ciic-partnership" className="w-full sm:w-auto">
                  <button className="w-full bg-white hover:bg-slate-100 text-[#0f2c59] font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer">
                    <span>Explore Agreement</span>
                    <ArrowRight className="w-4 h-4 text-[#772b38]" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Prestigious, Minimalist Welcome Content (Unwanted Badges Removed) */}
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <RevealLeft>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight font-display leading-tight">
              <span className="block uppercase text-slate-900">WELCOME TO</span>
              <span className="text-[#0f2c59] block">
                MAST<span className="text-[#772b38]">e</span>R INCUBATION FOUNDATION
              </span>
            </h2>

            <p className="text-xl sm:text-2xl font-bold text-[#dc2626] font-display mt-2">
              &ldquo;Launchpad for your Entrepreneurial Success&rdquo;
            </p>
          </RevealLeft>

          <RevealRight>
            <div className="space-y-4 max-w-3xl mx-auto text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              <p>
                <strong className="text-slate-900 font-bold">
                  MAST<span className="text-[#772b38]">e</span>R Incubation Foundation (MIF)
                </strong> is an institutional technology business incubator incorporated as a <strong className="text-slate-900 font-bold">Section 8 Not-For-Profit Company</strong>, based on the <strong className="text-slate-900 font-bold">M.A.M. College of Engineering and Technology (MAMCET)</strong> campus in Siruganur, Tiruchirappalli.
              </p>
              <p>
                Recognised by <strong className="text-blue-800 font-bold">StartupTN</strong> as an official Pre-Incubation Centre and the Ministry of MSME as an approved <strong className="text-slate-900 font-bold">Host Institution (HI)</strong>, MIF empowers student innovators, research faculty, and regional founders to build, protect, and scale deep-tech solutions through structured grant readiness and expert industrial mentorship.
              </p>
            </div>
          </RevealRight>
        </div>

        {/* ================= Empowering Innovation and Entrepreneurship (3-Card Section) ================= */}
        <div className="max-w-6xl mx-auto pt-8">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0f2c59] font-display tracking-tight">
              &ldquo;Empowering Innovation and Entrepreneurship&rdquo;
            </h3>
          </div>

          <StaggerContainer stagger={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Incubate Technological Ideas */}
            <StaggerItem>
              <XYZCard depth={8}>
                <div className="h-full p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 shadow-xs hover:shadow-md hover:border-red-400 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3 text-[#0f2c59]">
                      <Lightbulb className="w-5 h-5 text-red-600 shrink-0" />
                      <h4 className="text-lg font-bold font-display">Incubate Technological Ideas</h4>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      MASTeR Incubation Foundation is a dedicated facility to incubate technological ideas and engineering innovations, enabling early-stage start-ups to succeed in the competitive commercial marketplace.
                    </p>
                  </div>
                </div>
              </XYZCard>
            </StaggerItem>

            {/* Card 2: Research And Development */}
            <StaggerItem>
              <XYZCard depth={8}>
                <div className="h-full p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3 text-[#0f2c59]">
                      <FlaskConical className="w-5 h-5 text-blue-600 shrink-0" />
                      <h4 className="text-lg font-bold font-display">Research And Development</h4>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      We bridge critical gaps across the innovation-entrepreneurship-investment ecosystem, ensuring full commercial and patent utilization of academic and departmental R&D breakthroughs.
                    </p>
                  </div>
                </div>
              </XYZCard>
            </StaggerItem>

            {/* Card 3: Guide And Support */}
            <StaggerItem>
              <XYZCard depth={8}>
                <div className="h-full p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3 text-[#0f2c59]">
                      <Handshake className="w-5 h-5 text-indigo-600 shrink-0" />
                      <h4 className="text-lg font-bold font-display">Guide And Support</h4>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      To guide and support potent student and faculty entrepreneurs to avail non-dilutive seed funding (TANSEED, MSME, EDII-TN) for product realization, field validation, and marketing.
                    </p>
                  </div>
                </div>
              </XYZCard>
            </StaggerItem>
          </StaggerContainer>

          {/* Clean Action CTAs */}
          <div className="pt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/about">
              <Button className="bg-[#772b38] hover:bg-[#5e212b] text-white font-extrabold text-sm h-12 px-8 rounded-xl shadow-md gap-2">
                <span>About Our Foundation</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" className="border-slate-300 text-slate-800 font-bold text-sm h-12 px-7 rounded-xl hover:bg-slate-50">
                View 4-Stage Pathway
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
