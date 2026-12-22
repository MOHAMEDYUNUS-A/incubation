"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOUNDATION_INFO } from "@/lib/db/mockData";
import { useSiteContent } from "@/context/ContentContext";
import { MapPin, Mail, Phone, ExternalLink, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const pathname = usePathname();
  const { content } = useSiteContent();

  // Dynamically resolve contact information configured by Admin
  const contact = content?.contact || {};
  const managerName = contact.managerName || FOUNDATION_INFO.manager.name;
  const managerRole = contact.managerRole || FOUNDATION_INFO.manager.role;
  const managerPhone = contact.managerPhone || contact.phone || FOUNDATION_INFO.manager.phone;
  const managerEmail = contact.managerEmail || contact.email || FOUNDATION_INFO.manager.email;

  const coordinatorName = contact.coordinatorName || FOUNDATION_INFO.coordinator.name;
  const coordinatorRole = contact.coordinatorRole || FOUNDATION_INFO.coordinator.role;
  const coordinatorPhone = contact.coordinatorPhone || FOUNDATION_INFO.coordinator.phone;
  const coordinatorEmail = contact.coordinatorEmail || FOUNDATION_INFO.coordinator.email;

  const address = contact.address || FOUNDATION_INFO.address;
  const website = contact.socialLinks?.website || FOUNDATION_INFO.website;

  // Admin portal has its own dedicated administrative layout and sidebar
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer id="contact" className="relative z-10 bg-[#071426] text-slate-300 pt-16 sm:pt-20 pb-12">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-800">
          {/* Col 1: Brand & Institutional Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="w-14 h-14 rounded-2xl bg-white p-2 flex items-center justify-center border border-white/20 shadow-md group-hover:scale-105 transition-transform shrink-0">
                <img
                  src="/logos/official-mif-logo.png"
                  alt="MASTeR Incubation Foundation Crest"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl sm:text-2xl tracking-tight text-white font-display leading-tight">
                  MAST<span className="text-[#ff8097]">e</span>R
                </span>
                <span className="text-xs text-slate-200 font-bold tracking-tight">
                  Incubation Foundation (MIF)
                </span>
                <span className="text-[11px] text-slate-400 font-medium tracking-normal mt-0.5">
                  Pre-Incubation Centre · MAMCET Campus
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-300 leading-relaxed pr-2">
              An official <strong className="text-white">Pre-Incubation Centre</strong> incorporated as a <strong className="text-white">Section 8 Not-For-Profit Company</strong> at <strong className="text-white">M.A.M. College of Engineering &amp; Technology (MAMCET)</strong>, Siruganur, Tiruchirappalli. Driving regional student innovation, deep-tech prototyping, and MSME venture support.
            </p>

            {/* Direct Social Links & QR Codes */}
            <div className="pt-2">
              <div className="text-[11px] font-bold text-white uppercase tracking-wider mb-2.5">
                Official Social Communities:
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/master_incubation_foundation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center hover:bg-white/10 hover:border-[#772b38]/60 transition-all group"
                  title="Follow MIF on Instagram"
                >
                  <img
                    src="/images/qr-instagram.png"
                    alt="Instagram QR"
                    loading="lazy"
                    className="w-14 h-14 object-contain rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <span className="text-[10px] font-bold text-slate-300 group-hover:text-pink-400 mt-1 flex items-center gap-1">
                    Instagram <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </a>

                <a
                  href="https://in.linkedin.com/in/master-incubation-foundation-02301b446"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center hover:bg-white/10 hover:border-blue-400/60 transition-all group"
                  title="Connect with MIF on LinkedIn"
                >
                  <img
                    src="/images/qr-linkedin.png"
                    alt="LinkedIn QR"
                    loading="lazy"
                    className="w-14 h-14 object-contain rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <span className="text-[10px] font-bold text-slate-300 group-hover:text-blue-400 mt-1 flex items-center gap-1">
                    LinkedIn <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Portals (3 cols, 2-column balanced grid) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Portals
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <li>
                <Link href="/" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" prefetch={false} className="hover:text-rose-300 transition-colors">
                  About Foundation
                </Link>
              </li>
              <li>
                <Link href="/mentors" prefetch={false} className="text-[#ff8097] hover:text-white font-semibold transition-colors flex items-center gap-1">
                  <span>Our Mentors</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </Link>
              </li>
              <li>
                <Link href="/leadership" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Leadership Council
                </Link>
              </li>
              <li>
                <Link href="/impact" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Ecosystem Impact
                </Link>
              </li>
              <li>
                <Link href="/focus-areas" prefetch={false} className="hover:text-rose-300 transition-colors">
                  7 Focus Areas
                </Link>
              </li>
              <li>
                <Link href="/programs" prefetch={false} className="hover:text-rose-300 transition-colors">
                  4-Stage Pathway
                </Link>
              </li>
              <li>
                <Link href="/facilities" prefetch={false} className="hover:text-rose-300 transition-colors">
                  4,000 Sq. Ft. Facility
                </Link>
              </li>
              <li>
                <Link href="/startups" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Startup Directory
                </Link>
              </li>
              <li>
                <Link href="/success-stories" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/alumni" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Alumni Guild
                </Link>
              </li>
              <li>
                <Link href="/apply" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Apply for Cohort
                </Link>
              </li>
              <li>
                <Link href="/apply/status" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Track Application
                </Link>
              </li>
              <li>
                <Link href="/events" prefetch={false} className="hover:text-rose-300 transition-colors">
                  Events & Bootcamps
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Incubation Leadership (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Incubation Leadership
            </h4>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#772b38]/70 transition-colors">
                <div className="font-bold text-white text-sm">{managerName}</div>
                <div className="text-[11px] text-[#ff8097] font-semibold">{managerRole}</div>
                <a
                  href={`tel:${managerPhone}`}
                  className="text-[11px] text-slate-300 hover:text-white mt-1.5 flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{managerPhone}</span>
                </a>
                <a
                  href={`mailto:${managerEmail}`}
                  className="text-[11px] text-slate-300 hover:text-white truncate flex items-center gap-1.5 mt-0.5 transition-colors"
                >
                  <Mail className="w-3 h-3 text-blue-400 shrink-0" />
                  <span className="truncate">{managerEmail}</span>
                </a>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#772b38]/70 transition-colors">
                <div className="font-bold text-white text-sm">{coordinatorName}</div>
                <div className="text-[11px] text-[#ff8097] font-semibold">{coordinatorRole}</div>
                <a
                  href={`tel:${coordinatorPhone}`}
                  className="text-[11px] text-slate-300 hover:text-white mt-1.5 flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{coordinatorPhone}</span>
                </a>
                <a
                  href={`mailto:${coordinatorEmail}`}
                  className="text-[11px] text-slate-300 hover:text-white truncate flex items-center gap-1.5 mt-0.5 transition-colors"
                >
                  <Mail className="w-3 h-3 text-blue-400 shrink-0" />
                  <span className="truncate">{coordinatorEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Campus Location & Mentors CTA (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Campus Location
            </h4>
            <a
              href="https://share.google/V18XLHgF6Rh85vNA0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-xs text-slate-300 hover:text-white transition-colors group p-3 rounded-2xl bg-white/5 border border-white/10"
              title="Open Location on Google Maps"
            >
              <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <div>
                <span>{address}</span>
                <span className="text-red-400 font-bold block mt-1 flex items-center gap-1">
                  View on Google Maps <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>

            <div className="pt-2 space-y-2.5">
              <h5 className="text-[11px] font-bold text-white uppercase tracking-wider">
                Our Mentors & Advisory
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Access empaneled industry leaders, patent attorneys, and deep-tech advisors at MAMCET campus.
              </p>
              <Link href="/mentors" className="block w-full pt-1">
                <Button
                  size="sm"
                  className="w-full bg-[#772b38] hover:bg-[#5e212b] text-white text-xs h-11 font-bold rounded-xl shadow-md gap-1.5 transition-all hover:scale-[1.02] cursor-pointer ring-1 ring-white/15"
                >
                  <span>Explore Our Mentors</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Institutional Accreditation Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            © {new Date().getFullYear()} {FOUNDATION_INFO.name} ({FOUNDATION_INFO.acronym}). Incorporated under the Companies Act, 2013.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admin" className="hover:text-red-400 transition-colors font-medium">
              Admin Portal
            </Link>
            <span className="text-white/20">|</span>
            <a
              href={FOUNDATION_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-400 transition-colors font-medium"
            >
              MAMCET Official Campus Portal ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
