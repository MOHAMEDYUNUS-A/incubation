"use client";

import React from "react";
import Link from "next/link";
import {
  Sun,
  Wrench,
  Sprout,
  BrainCircuit,
  Building2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  RevealLeft,
  RevealRight,
  StaggerContainer,
  StaggerItem,
  XYZCard,
} from "@/components/animations/LightAnimations";

interface FocusSector {
  id: string;
  number: string;
  title: string;
  image: string;
  tag: string;
  icon: React.ElementType;
}

const SECTORS: FocusSector[] = [
  {
    id: "solar-renewable",
    number: "01",
    title: "Solar Energy & Renewable Power Systems",
    image: "/images/focus-areas/solar-renewable.jpg",
    tag: "Solar PV · Microgrids · Energy Storage",
    icon: Sun,
  },
  {
    id: "product-engineering",
    number: "02",
    title: "Product Engineering & Manufacturing",
    image: "/images/focus-areas/product-engineering.jpg",
    tag: "3D Prototyping · CNC Tooling · Rural Machinery",
    icon: Wrench,
  },
  {
    id: "smart-agriculture",
    number: "03",
    title: "Smart Agriculture & Farm Automation",
    image: "/images/focus-areas/smart-agriculture.jpg",
    tag: "Precision Irrigation · Soil Telemetry · Farm Tech",
    icon: Sprout,
  },
  {
    id: "ai-digital",
    number: "04",
    title: "AI & Digital Technologies",
    image: "/images/labs/ece-lab.jpeg",
    tag: "Applied Edge AI · Analytics · Digital Platforms",
    icon: BrainCircuit,
  },
  {
    id: "environmental-infra",
    number: "05",
    title: "Environmental & Sustainable Infrastructure Technologies",
    image: "/images/focus-areas/environmental-infra.jpg",
    tag: "Water Purification · Waste-to-Energy · Eco-Infra",
    icon: Building2,
  },
];

export default function FocusAreas() {
  return (
    <section id="focus-areas" className="py-16 sm:py-24 bg-slate-50 relative border-t border-slate-200/70">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <RevealLeft className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 font-display tracking-tight">
              Rural Technology &amp; Renewable Energy
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal leading-relaxed">
              Our primary incubation domain spans 5 core engineering tracks, backed by MAMCET prototyping labs and faculty mentorship.
            </p>
          </RevealLeft>

          <RevealRight>
            <Link href="/focus-areas" prefetch={false}>
              <Button
                variant="outline"
                className="border-slate-300 bg-white text-slate-800 hover:bg-slate-100 text-xs font-bold h-10 px-5 gap-2 rounded-xl"
              >
                <span>Explore Focus Areas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </RevealRight>
        </div>

        {/* Balanced 6-column bento: 2 flagship cards on top (col-span-3), 3 cards below (col-span-2) */}
        <StaggerContainer stagger={0.07} className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6">
          {SECTORS.map((sector, idx) => {
            const Icon = sector.icon;
            const spanClass = idx < 2 ? "md:col-span-3" : "md:col-span-2";
            return (
              <StaggerItem key={sector.id} className={spanClass}>
                <XYZCard depth={8}>
                  <Link
                    href="/focus-areas"
                    prefetch={false}
                    className="group h-full rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#0f2c59]/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        <img
                          src={sector.image}
                          alt={sector.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                        <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-white text-[#0f2c59] flex items-center justify-center shadow-md">
                          <Icon className="w-4 h-4 text-[#772b38]" />
                        </div>

                        <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-lg bg-slate-950/90 text-white text-[11px] font-semibold tabular-nums">
                          {sector.number}
                        </div>
                      </div>

                      <div className="p-5 pb-2.5">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display group-hover:text-[#0f2c59] transition-colors leading-snug">
                          {sector.title}
                        </h3>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-0">
                      <p className="text-xs font-medium text-slate-500 pt-2.5 border-t border-slate-100">
                        {sector.tag}
                      </p>
                    </div>
                  </Link>
                </XYZCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
