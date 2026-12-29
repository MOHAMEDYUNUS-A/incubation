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
    image: "/images/focus-areas/renewable-energy-cleantech.jpg",
    tag: "Solar PV · Microgrids · Storage Systems",
    icon: Sun,
  },
  {
    id: "product-engineering",
    number: "02",
    title: "Product Engineering & Manufacturing",
    image: "/images/focus-areas/robotics-drones.jpg",
    tag: "3D Prototyping · CNC · Rural Machinery",
    icon: Wrench,
  },
  {
    id: "smart-agriculture",
    number: "03",
    title: "Smart Agriculture & Farm Automation",
    image: "/images/focus-areas/agritech-biomaterial.jpg",
    tag: "Soil Telemetry · Irrigation IoT · Farm Tech",
    icon: Sprout,
  },
  {
    id: "ai-digital",
    number: "04",
    title: "AI & Digital Technologies",
    image: "/images/focus-areas/ai-edge-compute.jpg",
    tag: "Edge AI · Computer Vision · Digital Tools",
    icon: BrainCircuit,
  },
  {
    id: "environmental-infra",
    number: "05",
    title: "Environmental & Sustainable Infrastructure Technologies",
    image: "/images/focus-areas/iot-telemetry.jpg",
    tag: "Water Purification · Waste-to-Energy · Eco-Infra",
    icon: Building2,
  },
];

export default function FocusAreas() {
  return (
    <section id="focus-areas" className="py-16 sm:py-24 bg-slate-50 relative">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <RevealLeft>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#772b38] mb-1.5">
              Primary Domain: Rural Technology &amp; Renewable Energy
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 font-display tracking-tight uppercase">
              5 Priority Focus Areas
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 font-normal max-w-2xl">
              Specialized research bays, prototyping equipment, and mentorship tracks built around rural technology and renewable energy innovation.
            </p>
          </RevealLeft>

          <RevealRight>
            <Link href="/focus-areas" prefetch={false}>
              <Button
                variant="outline"
                className="border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold h-9 px-4 gap-1.5"
              >
                <span>Explore Focus Areas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </RevealRight>
        </div>

        <StaggerContainer stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <StaggerItem key={sector.id}>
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
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                        <div className="absolute top-2.5 left-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white text-[#0f2c59] flex items-center justify-center shadow-md">
                            <Icon className="w-4 h-4 text-[#772b38]" />
                          </div>
                        </div>

                        <div className="absolute top-2.5 right-2.5">
                          <span className="px-2 py-0.5 rounded-md bg-slate-950/85 text-white text-[10px] font-mono font-bold">
                            {sector.number}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 pb-2">
                        <h3 className="text-base font-bold text-slate-900 font-display group-hover:text-[#0f2c59] transition-colors leading-snug">
                          {sector.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <p className="text-[11px] font-medium text-slate-500 pt-2 border-t border-slate-100">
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
