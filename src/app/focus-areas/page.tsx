"use client";

import React from "react";
import Link from "next/link";
import { FOCUS_AREAS, PRIMARY_FOCUS_DOMAIN } from "@/lib/db/mockData";
import {
  Sun,
  Wrench,
  Sprout,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ArrowRight,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp, RevealLeft, RevealRight, XYZCard } from "@/components/animations/LightAnimations";

const ICON_MAP: Record<string, React.ElementType> = {
  Sun,
  Wrench,
  Sprout,
  BrainCircuit,
  Building2,
};

const TRACK_IMAGES: Record<string, string> = {
  "solar-renewable": "/images/focus-areas/solar-renewable.jpg",
  "product-engineering": "/images/focus-areas/product-engineering.jpg",
  "smart-agriculture": "/images/focus-areas/smart-agriculture.jpg",
  "ai-digital": "/images/labs/ece-lab.jpeg",
  "environmental-infra": "/images/focus-areas/environmental-infra.jpg",
};

export default function FocusAreasPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-slate-50 min-h-screen">
      {/* Primary Domain Architectural Header */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16 mb-12">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <FadeUp className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight font-display leading-tight">
              Primary Domain: {PRIMARY_FOCUS_DOMAIN}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed font-normal max-w-[68ch]">
              Our incubation cohorts, rapid prototyping laboratories, and faculty advisory tracks are structured around 5 specialized engineering areas that solve real rural, agricultural, energy, and sustainable infrastructure challenges.
            </p>
          </FadeUp>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-8 pt-6 border-t border-slate-200/80">
            {FOCUS_AREAS.map((area, idx) => (
              <a
                key={area.id}
                href={`#${area.id}`}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#0f2c59]/40 hover:bg-white transition-colors text-left"
              >
                <div className="text-[11px] font-bold text-[#772b38] tabular-nums mb-0.5">
                  0{idx + 1}
                </div>
                <div className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                  {area.title}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="space-y-8">
          {FOCUS_AREAS.map((area, idx) => {
            const Icon = ICON_MAP[area.iconName] || Compass;
            const trackImage = TRACK_IMAGES[area.id] || "/images/focus-areas/solar-renewable.jpg";
            const Wrapper = idx % 2 === 0 ? RevealLeft : RevealRight;

            return (
              <Wrapper key={area.id} delay={0.05 * idx}>
                <div id={area.id} className="scroll-mt-28">
                  <XYZCard depth={6}>
                    <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#0f2c59]/35 transition-all duration-300">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 space-y-5">
                          <div className="flex items-start gap-3.5">
                            <div className="w-12 h-12 rounded-2xl bg-[#772b38]/10 border border-[#772b38]/20 flex items-center justify-center text-[#772b38] shrink-0 mt-0.5">
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <span className="text-xs font-bold text-[#772b38] tracking-wide tabular-nums">
                                Focus Track 0{idx + 1}
                              </span>
                              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display leading-snug">
                                {area.title}
                              </h2>
                            </div>
                          </div>

                          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-[65ch]">
                            {area.description}
                          </p>

                          <div className="pt-2">
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                              Specialized Applications &amp; Prototyping Scope
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {area.subtracks.map((sub, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-2.5 text-xs text-slate-700 p-3 rounded-xl bg-slate-50 border border-slate-200/70"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                  <span className="font-semibold">{sub}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-slate-50 border border-slate-200/90 h-full group/card">
                          <div>
                            <div className="rounded-xl overflow-hidden mb-4 border border-slate-200 aspect-[16/10] bg-slate-100 relative">
                              <img
                                src={trackImage}
                                alt={area.title}
                                loading={idx === 0 ? "eager" : "lazy"}
                                decoding="async"
                                className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg bg-slate-950/85 text-[11px] font-bold text-white border border-white/15 tabular-nums">
                                0{idx + 1} / 05
                              </div>
                            </div>

                            <h3 className="text-base font-bold text-slate-900 mb-1.5 font-display">
                              MIF Faculty Mentorship &amp; Labs
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-5 font-normal">
                              Access dedicated departmental workshops, field testing equipment, and TANSEED / MSME grant mentoring in this track.
                            </p>
                          </div>

                          <Link href={`/apply?track=${area.categoryKey}`} prefetch={false}>
                            <Button className="w-full bg-[#0f2c59] hover:bg-[#091b34] text-white font-bold text-xs h-11 gap-2 rounded-xl shadow-sm cursor-pointer">
                              <span>Apply in This Focus Area</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </XYZCard>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}
