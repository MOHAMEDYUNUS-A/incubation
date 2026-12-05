"use client";

import React from "react";
import Link from "next/link";
import {
  Lightbulb,
  Microscope,
  Handshake,
  TrendingUp,
  Globe2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  FadeUp,
  XYZCard,
  RevealLeft,
  RevealRight,
} from "@/components/animations/LightAnimations";

interface ProcessStep {
  step: string;
  code: string;
  phase: string;
  title: string;
  headline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  glowShadow: string;
  metric: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    code: "M1",
    phase: "Phase 01 · Ideation & Design Thinking",
    title: "Cultivate Mindset & Research",
    headline: "Problem Discovery & Interdisciplinary Ideation",
    description:
      "We begin by understanding user pain points, real-world industry friction, and technology constraints. Through design thinking hackathons and problem dossiers, engineering concepts are validated for genuine desirability before fabrication starts.",
    icon: Lightbulb,
    gradient: "from-[#772b38] via-[#8c3243] to-[#45151e]",
    glowShadow: "shadow-[0_20px_50px_rgba(119,43,56,0.28)]",
    metric: "100+ Student Creators Screened per Cohort",
  },
  {
    step: "02",
    code: "M2",
    phase: "Phase 02 · Lab to Proof-of-Concept",
    title: "Research Translation",
    headline: "Hardware Prototyping & TRL-4 Fabrication",
    description:
      "Transforming laboratory breakthroughs into benchtop working prototypes. Startups leverage MAMCET's rapid 3D printing equipment, multi-layer PCB design workbenches, and IoT telemetry testing to reach TRL-4 functional maturity.",
    icon: Microscope,
    gradient: "from-[#0f2c59] via-[#16437e] to-[#081d3c]",
    glowShadow: "shadow-[0_20px_50px_rgba(15,44,89,0.28)]",
    metric: "15+ Hardware Prototyping Bays & Maker Labs",
  },
  {
    step: "03",
    code: "M3",
    phase: "Phase 03 · Industrial Alliances & MoUs",
    title: "Industry Collaboration",
    headline: "Corporate Sandboxes & Bilateral Pilots",
    description:
      "Collaborating with manufacturing corporations, technology enterprises, and research bodies. Founders gain direct access to operational factory lines, live testing environments, and customer pilot agreements.",
    icon: Handshake,
    gradient: "from-[#b45309] via-[#d97706] to-[#78350f]",
    glowShadow: "shadow-[0_20px_50px_rgba(217,119,6,0.28)]",
    metric: "8+ Active Industry MoUs & Enterprise Sandboxes",
  },
  {
    step: "04",
    code: "M4",
    phase: "Phase 04 · Seed Grants & Term Sheets",
    title: "Mentoring & Funding",
    headline: "TANSEED & Non-Dilutive Grant Deployment",
    description:
      "Equipping high-potential ventures with financial runway, cap-table governance, and investor readiness. Founders receive line-by-line grant proposal clinics for StartupTN TANSEED and MSME Idea Hackathon capital.",
    icon: TrendingUp,
    gradient: "from-[#047857] via-[#059669] to-[#064e3b]",
    glowShadow: "shadow-[0_20px_50px_rgba(5,150,105,0.28)]",
    metric: "Up to ₹15 Lakhs Seed Capital Support",
  },
  {
    step: "05",
    code: "M5",
    phase: "Phase 05 · Venture Scale & UN SDGs",
    title: "Sustainable Impact",
    headline: "Commercial Scale & UN SDG Alignment",
    description:
      "Promoting ethical, scalable, and socially responsible businesses that drive job creation across Central Tamil Nadu. Ventures embed circular economy principles aligned with the United Nations Sustainable Development Goals.",
    icon: Globe2,
    gradient: "from-[#6b21a8] via-[#7c3aed] to-[#3b0764]",
    glowShadow: "shadow-[0_20px_50px_rgba(124,58,237,0.28)]",
    metric: "UN SDGs 7, 8, 9 & 12 Institutional Alignment",
  },
];

export default function MissionRoadmap() {
  return (
    <div id="mission-roadmap" className="space-y-12 scroll-mt-36 sm:scroll-mt-44 overflow-x-hidden relative">
      <span id="mission-m1-m5" className="absolute -top-36 sm:-top-44 left-0 pointer-events-none" />

      {/* Top Section Header */}
      <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#772b38] uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#772b38]" />
            <span>Operational Excellence Roadmap</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-display tracking-tight leading-[1.15]">
            Strategic Mission Objectives{" "}
            <span className="text-[#772b38]">(M1 to M5)</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-2xl">
            Structured operational objectives guiding every venture cohort from napkin sketch ideation to prototype validation, industrial MoUs, and venture scale.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:text-[#772b38] hover:border-[#772b38]/40 transition-colors shadow-2xs hover:shadow-sm"
          >
            <span>View 4-Stage Pre-Incubation Pathway</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </FadeUp>

      {/* Process Roadmap Cards */}
      <div className="relative py-6 sm:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none rounded-3xl" />

        <div className="relative z-10 space-y-8 sm:space-y-10">
          {PROCESS_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const isEven = idx % 2 === 1;
            const SidebarReveal = isEven ? RevealRight : RevealLeft;
            const CardReveal = isEven ? RevealLeft : RevealRight;

            return (
              <div key={step.step} className="relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                  {/* Editorial Summary Sidebar */}
                  <SidebarReveal
                    delay={0.06}
                    className={`space-y-3 lg:col-span-5 ${
                      isEven ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6"
                    }`}
                  >
                    <span className="text-xs font-mono font-bold text-[#772b38] uppercase tracking-wider block">
                      {step.phase}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
                      {step.headline}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {step.description}
                    </p>

                    <div className="pt-1 text-xs font-bold text-[#0f2c59]">
                      {step.metric}
                    </div>
                  </SidebarReveal>

                  {/* Executive Phase Card */}
                  <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <CardReveal delay={0.1}>
                      <XYZCard depth={12}>
                        <div
                          className={`relative rounded-3xl p-7 sm:p-9 text-white bg-gradient-to-br ${step.gradient} ${step.glowShadow} transition-all duration-300 hover:scale-[1.015] border border-white/20 overflow-hidden group`}
                        >
                          <div className="flex items-start justify-between gap-4 mb-5">
                            <div>
                              <span className="text-xs font-mono font-bold uppercase tracking-widest text-white/75 block mb-1">
                                Objective {step.code} · Step {step.step}
                              </span>
                              <h4 className="text-2xl sm:text-3xl font-black !text-white font-display tracking-tight">
                                {step.title}
                              </h4>
                            </div>

                            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-white shrink-0 backdrop-blur-xs group-hover:scale-110 transition-transform">
                              <StepIcon className="w-6 h-6" />
                            </div>
                          </div>

                          <p className="text-sm sm:text-base !text-white/90 leading-relaxed font-normal mb-5">
                            {step.description}
                          </p>

                          <div className="pt-4 border-t border-white/20 flex items-center justify-between gap-3 text-xs">
                            <span className="font-semibold text-white/90">{step.metric}</span>
                            <span className="font-mono font-bold px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-[11px] shrink-0">
                              {step.code}
                            </span>
                          </div>
                        </div>
                      </XYZCard>
                    </CardReveal>
                  </div>
                </div>

                {/* Minimal Clean Flow Connector */}
                {idx < PROCESS_STEPS.length - 1 && (
                  <FadeUp delay={0.1} className="flex items-center justify-center my-5 sm:my-7 pointer-events-none">
                    <div className="flex flex-col items-center">
                      <div className="w-0.5 h-8 border-l-2 border-dashed border-[#772b38]/40" />
                      <div className="w-8 h-8 rounded-full bg-white border-2 border-[#772b38] flex items-center justify-center text-xs font-black text-[#772b38] shadow-sm">
                        <span className="text-[13px] font-bold">↓</span>
                      </div>
                    </div>
                  </FadeUp>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
