"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Calendar,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ChevronRight,
  Rocket,
  ArrowLeft,
  UserCheck,
  TrendingUp,
} from "lucide-react";
import { STARTUP_SHOWCASE, StartupShowcaseItem } from "@/lib/db/mockData";
import { useSiteContent } from "@/context/ContentContext";

export default function StartupProfileSlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const { content } = useSiteContent();

  const venture = useMemo<StartupShowcaseItem>(() => {
    const list: any[] =
      content?.startups !== undefined && Array.isArray(content.startups) && content.startups.length > 0
        ? content.startups
        : STARTUP_SHOWCASE;

    const match = list.find((s) => {
      const generatedSlug = (s.slug || s.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return (
        generatedSlug === slug.toLowerCase() ||
        (s.id || "").toLowerCase() === slug.toLowerCase()
      );
    });

    return match || list[0] || STARTUP_SHOWCASE[0];
  }, [content?.startups, slug]);

  const founders = venture.founderProfiles || [];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/startups" className="hover:text-slate-900 transition">Startup Directory</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0f2c59] font-bold truncate">{venture.name}</span>
          </div>

          <Link
            href="/startups"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f2c59] hover:text-[#772b38] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Startups</span>
          </Link>
        </div>

        {/* Venture Overview Card (Zero Passport Sections) */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-24 h-24 rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-center shrink-0 shadow-xs">
                {venture.logo ? (
                  <img
                    src={venture.logo}
                    alt={`${venture.name} logo`}
                    className="max-w-full max-h-full object-contain"
                  />
                ) : (
                  <Rocket className="w-9 h-9 text-[#0f2c59]" />
                )}
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-display tracking-tight">
                  {venture.name}
                </h1>
                <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
                  {venture.oneLiner}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#772b38]" />
                    Siruganur, Tiruchirappalli · MIF MAMCET
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0f2c59]" />
                    {venture.cohort || "Incubated Venture"}
                  </span>
                  {venture.impactMetric && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                      {venture.impactMetric}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Direct Links Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80">
            {venture.website && (
              <a
                href={venture.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#0f2c59] hover:bg-[#091b34] text-white text-xs font-bold transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Visit Official Website</span>
              </a>
            )}
            {venture.linkedin && (
              <a
                href={venture.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-white border border-slate-300 hover:border-[#0077b5] text-slate-800 hover:text-[#0077b5] text-xs font-bold transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>Company LinkedIn</span>
              </a>
            )}
            {venture.email && (
              <a
                href={`mailto:${venture.email}`}
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-white border border-slate-300 hover:border-[#772b38] text-slate-800 hover:text-[#772b38] text-xs font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{venture.email}</span>
              </a>
            )}
          </div>
        </div>

        {/* Founders & Contact Details */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-xl font-black text-slate-900 font-display">
              Founding Leadership
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Direct founder contacts for partnerships, product inquiries, and incubation coordination.
            </p>
          </div>

          {founders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {founders.map((founder) => (
                <div
                  key={founder.name}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                      <UserCheck className="w-4 h-4 text-[#772b38] shrink-0" />
                      <span>{founder.name}</span>
                    </div>
                    {founder.role && (
                      <div className="text-xs font-medium text-slate-500 pl-6">
                        {founder.role} · {venture.name}
                      </div>
                    )}
                  </div>

                  <a
                    href={`tel:${founder.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#0f2c59] text-xs font-bold text-[#0f2c59] transition-colors shrink-0 tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{founder.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm font-semibold text-slate-800">
              {venture.founders}
            </div>
          )}

          {Array.isArray(venture.tags) && venture.tags.length > 0 && (
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
              {venture.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
