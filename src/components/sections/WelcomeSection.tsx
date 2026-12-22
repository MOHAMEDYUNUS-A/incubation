"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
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
    name: "Crescent Innovation Incubation Council (CIIC)",
    src: "/logos/crescent-innovation-council-logo.png",
    height: "h-12 sm:h-16 md:h-[76px]",
    isFeaturedPartner: true,
  },
  {
    name: "All India Council for Technical Education (AICTE)",
    src: "/logos/aicte-logo.png",
    height: "h-9 sm:h-12 md:h-14",
    isFeaturedPartner: false,
  },
  {
    name: "Institution's Innovation Council (Ministry of Education)",
    src: "/logos/iic-logo.png",
    height: "h-9 sm:h-12 md:h-14",
    isFeaturedPartner: false,
  },
  {
    name: "National Board of Accreditation (NBA)",
    src: "/logos/nba-logo.png",
    height: "h-9 sm:h-12 md:h-14",
    isFeaturedPartner: false,
  },
  {
    name: "M.A.M. College of Engineering & Technology (MAMCET)",
    src: "/logos/mamcet-logo.png",
    height: "h-9 sm:h-12 md:h-14",
    isFeaturedPartner: false,
  },
];

export default function WelcomeSection() {
  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Subtle Ambient Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(219,234,254,0.6),transparent_70%)] -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(254,226,226,0.45),transparent_70%)] -z-10" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ================= Accredited Institutional Logos Strip ================= */}
        <div className="flex justify-center mb-14">
          <div className="w-full max-w-6xl px-4 sm:px-8 py-4 sm:py-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 overflow-hidden">
            <div className="flex items-center justify-center lg:justify-start w-full lg:w-auto gap-2 shrink-0">
              <span className="text-[11px] sm:text-xs font-black text-[#0f2c59] uppercase tracking-wider whitespace-nowrap">
                Accredited Institutional Partners:
              </span>
            </div>

            {/* Mobile Running Marquee View (sm:hidden) */}
            <div className="sm:hidden w-full overflow-hidden relative py-1">
              <div className="flex items-center gap-6 w-max animate-marquee-ltr">
                {[...ACCREDITED_LOGOS, ...ACCREDITED_LOGOS].map((logo, idx) => (
                  <div
                    key={idx}
                    className={`shrink-0 flex items-center ${logo.isFeaturedPartner ? "px-3" : "px-2"}`}
                    title={logo.name}
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className={`${logo.height} w-auto object-contain drop-shadow-2xs`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tablet & Desktop Static Row View (hidden sm:flex) */}
            <div className="hidden sm:flex items-center justify-center lg:justify-end flex-wrap sm:flex-nowrap gap-4 md:gap-7 w-full lg:w-auto py-1">
              {ACCREDITED_LOGOS.map((logo, idx) => (
                <React.Fragment key={logo.name}>
                  {idx > 0 && <div className="h-8 w-px bg-slate-200 shrink-0" />}
                  <div
                    className={`shrink-0 flex items-center hover:scale-105 transition-transform ${
                      logo.isFeaturedPartner ? "px-1.5" : ""
                    }`}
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

        {/* Prestigious, Minimalist Welcome Content */}
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-14">
          <RevealLeft>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight font-display leading-tight">
              <span className="block uppercase text-slate-900">WELCOME TO</span>
              <span className="text-[#0f2c59] block">
                MAST<span className="text-[#772b38] lowercase">e</span>R INCUBATION FOUNDATION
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
                  MAST<span className="text-[#772b38] lowercase">e</span>R Incubation Foundation (MIF)
                </strong>{" "}
                is an official <strong className="text-[#0f2c59] font-extrabold">Pre-Incubation Centre</strong> incorporated as a{" "}
                <strong className="text-slate-900 font-bold">Section 8 Not-For-Profit Company</strong>, based on the{" "}
                <strong className="text-slate-900 font-bold">M.A.M. College of Engineering and Technology (MAMCET)</strong> campus in Siruganur, Tiruchirappalli.
              </p>
              <p>
                Recognised by <strong className="text-[#0f2c59] font-extrabold">StartupTN</strong> as an official{" "}
                <strong className="text-slate-900 font-bold">Pre-Incubation Centre</strong> and approved by the{" "}
                <strong className="text-[#772b38] font-black">Ministry of MSME, Government of India</strong> as a{" "}
                <strong className="text-slate-900 font-extrabold">Host Institution (HI)</strong>, MIF empowers student innovators, research faculty, and regional founders to build, protect, and scale deep-tech solutions through structured grant readiness and expert industrial mentorship.
              </p>
            </div>
          </RevealRight>
        </div>

        {/* ================= Prominent Official Government Recognition Callouts ================= */}
        <FadeUp className="max-w-5xl mx-auto mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Ministry of MSME Host Institution Recognition — Prominent Highlight */}
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#0f2c59] via-[#123368] to-[#0a1d3d] text-white border-2 border-[#772b38]/60 shadow-xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-36 h-36 bg-[radial-gradient(circle,rgba(119,43,56,0.35),transparent_70%)] pointer-events-none" />
              <div className="relative z-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#772b38] text-white text-[11px] font-black uppercase tracking-wider shadow-xs">
                    <Award className="w-3.5 h-3.5 text-amber-300" />
                    <span>Government of India Recognition</span>
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                    Up to ₹15 Lakhs Grant Support
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight leading-snug">
                  Ministry of MSME — Approved Host Institution (HI)
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  Recognised as an approved <strong className="text-white font-extrabold">Host Institution (HI)</strong> under the{" "}
                  <strong className="text-amber-300 font-bold">Ministry of MSME</strong>, enabling eligible student, faculty, and regional innovators to apply for MSME Idea Hackathon seed grant funding.
                </p>
              </div>
            </div>

            {/* StartupTN Pre-Incubation Centre Recognition */}
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-blue-50/70 text-slate-900 border-2 border-slate-200/90 hover:border-[#0f2c59]/40 shadow-lg relative overflow-hidden transition-colors">
              <div className="relative z-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f2c59] text-white text-[11px] font-black uppercase tracking-wider shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Government of Tamil Nadu</span>
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#772b38]">
                    Official Pre-Incubation Centre
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0f2c59] font-display tracking-tight leading-snug">
                  StartupTN Recognised Pre-Incubation Centre
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  Empaneled with <strong className="text-slate-900 font-bold">StartupTN</strong> to nurture early-stage ventures at MAMCET through structured mentorship, prototype validation, IPR support, and <strong className="text-[#772b38] font-bold">TANSEED</strong> grant readiness.
                </p>
              </div>
            </div>
          </div>
        </FadeUp>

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
