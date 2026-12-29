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
  "solar-renewable": "/images/focus-areas/renewable-energy-cleantech.jpg",
  "product-engineering": "/images/focus-areas/robotics-drones.jpg",
  "smart-agriculture": "/images/focus-areas/agritech-biomaterial.jpg",
  "ai-digital": "/images/focus-areas/ai-edge-compute.jpg",
  "environmental-infra": "/images/focus-areas/iot-telemetry.jpg",
};

export default function FocusAreasPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-24 bg-slate-50 min-h-screen">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <FadeUp className="max-w-3xl mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#772b38] mb-2">
            Primary Domain · {PRIMARY_FOCUS_DOMAIN}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight font-display">
            5 Core Focus Areas
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed font-normal">
            Under our primary domain of <strong className="text-slate-900">{PRIMARY_FOCUS_DOMAIN}</strong>, our prototyping maker labs and faculty mentors accelerate ventures across 5 focused engineering tracks.
          </p>
        </FadeUp>

        <div className="space-y-8">
          {FOCUS_AREAS.map((area, idx) => {
            const Icon = ICON_MAP[area.iconName] || Compass;
            const trackImage = TRACK_IMAGES[area.id] || "/images/incubation/incubation-workspace.jpeg";
            const Wrapper = idx % 2 === 0 ? RevealLeft : RevealRight;

            return (
              <Wrapper key={area.id} delay={0.05 * idx}>
                <XYZCard depth={6}>
                  <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#772b38]/40 transition-all duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-8 space-y-5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-[#772b38]/10 border border-[#772b38]/20 flex items-center justify-center text-[#772b38] shadow-xs shrink-0">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-xs font-mono text-[#772b38] font-bold tracking-wider">
                              TRACK 0{idx + 1}
                            </span>
                            <h2 className="text-2xl font-bold text-slate-900 font-display">{area.title}</h2>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                          {area.description}
                        </p>

                        <div className="pt-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3 font-mono">
                            Specialized Sub-Tracks &amp; Applications:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {area.subtracks.map((sub, i) => (
                              <div
                                key={i}
                                className="flex items-center gap-2.5 text-xs text-slate-700 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-rose-50/50 hover:border-[#772b38]/20 transition-all"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span className="font-medium">{sub}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between p-5 rounded-2xl bg-slate-50 border border-slate-200/90 h-full group/card">
                        <div>
                          <div className="rounded-xl overflow-hidden mb-4 border border-slate-200 aspect-video bg-slate-100 relative">
                            <img
                              src={trackImage}
                              alt={area.title}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-950/85 text-[10px] font-mono font-bold text-white border border-white/20">
                              Track 0{idx + 1}
                            </div>
                          </div>
                          <span className="text-[10px] font-mono font-bold text-[#772b38] uppercase tracking-wider">
                            Dedicated Mentorship Bay
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 mt-1 mb-2 font-display">
                            Faculty Guidance &amp; Maker Labs
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed mb-4 font-normal">
                            Access specialized departmental research labs, field testing benches, and grant proposal mentorship.
                          </p>
                        </div>

                        <Link href={`/apply?track=${area.categoryKey}`} prefetch={false}>
                          <Button className="w-full bg-[#772b38] hover:bg-[#5e212b] text-white font-bold text-xs h-10 gap-1.5 shadow-sm">
                            <span>Apply in this Track</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </XYZCard>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}
