import React from "react";
import Link from "next/link";
import { FOUNDATION_INFO } from "@/lib/db/mockData";
import {
  Shield,
  Target,
  Compass,
  ArrowRight,
  ExternalLink,
  Award,
  Users,
  Landmark,
  MapPin,
  Building2,
  Sparkles,
  Phone,
  Mail,
  CheckCircle2,
  Quote,
  Rocket,
  Lightbulb,
  Microscope,
  Handshake,
  TrendingUp,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import MissionRoadmap from "@/components/sections/MissionRoadmap";
import { FadeUp, RevealLeft, RevealRight, XYZCard } from "@/components/animations/LightAnimations";

export const metadata = {
  title: "About Us | MASTeR Incubation Foundation (MIF)",
  description:
    "Learn about the Section 8 not-for-profit company, StartupTN Recognised Pre-Incubation Centre accreditation, Ministry of MSME Host Institution status, infrastructure facilities, and governance at MAMCET Siruganur, Trichy.",
  openGraph: {
    title: "About Us | MASTeR Incubation Foundation (MIF)",
    description:
      "Official StartupTN Recognised Pre-Incubation Centre & Ministry of MSME Approved Host Institution at MAMCET Campus, Siruganur, Trichy.",
    url: "https://master-incubation.vercel.app/about",
    siteName: "MASTeR Incubation Foundation",
    images: [
      {
        url: "/images/incubation/incubation-centre.jpeg",
        width: 1200,
        height: 630,
        alt: "MASTeR Incubation Foundation Campus Facility at MAMCET",
      },
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MASTeR Incubation Foundation Official Digital Crest",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | MASTeR Incubation Foundation (MIF)",
    description:
      "Official StartupTN Recognised Pre-Incubation Centre & Ministry of MSME Approved Host Institution at MAMCET Campus, Siruganur, Trichy.",
    images: ["/images/incubation/incubation-centre.jpeg"],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-24 bg-slate-50 min-h-screen">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {/* =========================================================================
            SECTION 1: HERO & INSTITUTIONAL PROFILE WITH CAMPUS SHOWCASE
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-display leading-[1.1]">
              About MAST<span className="text-[#772b38]">e</span>R Incubation Foundation
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              MASTeR Incubation Foundation (MIF) is an official{" "}
              <strong className="text-slate-900 font-semibold">StartupTN Recognized Pre-Incubation Centre</strong> and{" "}
              <strong className="text-slate-900 font-semibold">Ministry of MSME Approved Host Institution (HI)</strong> established
              at <strong className="text-slate-900 font-semibold">M.A.M. College of Engineering and Technology (MAMCET)</strong>,
              Siruganur, Tiruchirappalli.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              We empower student engineers, faculty researchers, and regional founders to convert breakthrough innovations into
              commercially viable deep-tech enterprises through hardware prototyping makerspaces, TANSEED seed grants, and verified
              digital credentials.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                <span className="text-xl sm:text-2xl font-black text-[#0f2c59] block">StartupTN</span>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Recognised Centre</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                <span className="text-xl sm:text-2xl font-black text-[#772b38] block">15+ Desks</span>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Resident Workstations</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs col-span-2 sm:col-span-1">
                <span className="text-xl sm:text-2xl font-black text-emerald-700 block">4,000</span>
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Sq.Ft. Space</span>
              </div>
            </div>
          </div>

          {/* Right Campus Imagery Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200 shadow-xl bg-slate-900 group">
              <img
                src="/images/incubation/mamcet-main-campus.jpg"
                alt="M.A.M. College of Engineering and Technology (MAMCET) Institutional Campus, Siruganur, Trichy - Home of MASTeR Incubation Foundation"
                className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-red-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Siruganur, Tiruchirappalli (NH 45)</span>
                </div>
                <h3 className="text-lg font-bold">MAMCET Institutional Campus</h3>
                <p className="text-xs text-slate-300">
                  Home of MASTeR Incubation Foundation, hosting IoT labs, hardware workbenches, and resident ventures.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 2: STRATEGIC VISION & INSTITUTIONAL MANDATE (ELEVATED & ANIMATED)
           ========================================================================= */}
        <div className="space-y-10">
          <FadeUp className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 font-display tracking-tight">
              Vision, Mandate & Strategic Roadmap
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              Guiding transformative engineering research, pre-incubation cohorts, and venture acceleration across Central Tamil Nadu.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Our Vision Card - 6 Columns with RevealLeft */}
            <div className="lg:col-span-6">
              <RevealLeft delay={0.08} className="h-full">
                <XYZCard depth={8}>
                  <div className="rounded-3xl bg-gradient-to-br from-white via-white to-rose-50/40 border border-slate-200/90 p-8 sm:p-10 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between relative overflow-hidden group h-full">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#772b38]/5 rounded-bl-full pointer-events-none transition-transform group-hover:scale-110 duration-500" />
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-2xl bg-[#772b38]/10 border border-[#772b38]/25 flex items-center justify-center text-[#772b38] shadow-xs">
                          <Compass className="w-7 h-7" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                          Our Vision
                        </h3>
                        <div className="relative pl-6 border-l-4 border-[#772b38] py-1">
                          <Quote className="w-8 h-8 text-[#772b38]/20 absolute -top-3 -left-2 -z-10" />
                          <p className="text-base sm:text-lg text-slate-800 leading-relaxed font-serif italic font-medium">
                            &ldquo;{FOUNDATION_INFO.vision}&rdquo;
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>NISP Aligned Policy</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200/70">
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                        <span>Higher Education Innovation</span>
                      </div>
                    </div>
                  </div>
                </XYZCard>
              </RevealLeft>
            </div>

            {/* Institutional Mandate Card - 6 Columns with RevealRight */}
            <div className="lg:col-span-6">
              <RevealRight delay={0.12} className="h-full">
                <XYZCard depth={8}>
                  <div className="rounded-3xl bg-gradient-to-br from-[#0a182e] via-[#0f2c59] to-[#06101e] text-white p-8 sm:p-10 shadow-xl shadow-blue-950/20 flex flex-col justify-between relative overflow-hidden group h-full">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-rose-500/10 via-transparent to-transparent pointer-events-none" />
                    <div className="relative z-10 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-rose-300 shadow-xs backdrop-blur-xs">
                          <Target className="w-7 h-7 text-[#ff8097]" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                          Institutional Mandate
                        </h3>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                          MIF functions as a single-window technology launchpad connecting student innovators, faculty researchers, and regional founders with prototyping makerspaces, intellectual property advisory, corporate mentors, and venture capital syndicates.
                        </p>
                      </div>

                      {/* 4 Pillars of the Mandate */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-[#ff8097] text-xs font-bold uppercase tracking-wider mb-0.5">4,000 Sq. Ft.</div>
                          <div className="text-[11px] text-slate-300 font-medium">Prototyping & Testing Bays</div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-0.5">StartupTN & MSME</div>
                          <div className="text-[11px] text-slate-300 font-medium">Pre-Incubation & HI Approved</div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-0.5">Up to ₹15 Lakhs</div>
                          <div className="text-[11px] text-slate-300 font-medium">MSME & TANSEED Grant Support</div>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-0.5">1-on-1 Mentorship</div>
                          <div className="text-[11px] text-slate-300 font-medium">IITMIC & Industry Leaders</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                      <span className="flex items-center gap-1.5 text-rose-200 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff8097]" />
                        <span>Ministry of MSME & StartupTN Endorsed</span>
                      </span>
                      <Link href="/facilities" className="hover:text-white transition-colors underline font-medium flex items-center gap-1">
                        <span>View Facilities</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </XYZCard>
              </RevealRight>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 3: STRATEGIC CO-INCUBATION AGREEMENT (CIIC & MIF)
           ========================================================================= */}
        <section id="ciic-partnership" className="space-y-8 scroll-mt-28">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#0f2c59] to-[#0a182e] border-2 border-[#772b38]/40 p-6 sm:p-10 md:p-12 text-white shadow-2xl relative overflow-hidden">
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#772b38]/20 rounded-bl-full pointer-events-none blur-2xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-tr-full pointer-events-none blur-2xl" />

            <div className="relative z-10 space-y-10">
              {/* Header with Joint Logos */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div className="flex items-center gap-4 sm:gap-6">
                  {/* MIF Official Crest */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-2 shadow-xl flex items-center justify-center shrink-0">
                    <img
                      src="/logos/official-mif-logo.png"
                      alt="MASTeR Incubation Foundation (MIF) Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Partnership Handshake Bridge */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#ff8097] shrink-0 shadow-inner">
                    <Handshake className="w-5 h-5 sm:w-6 sm:h-6 text-[#ff8097]" />
                  </div>

                  {/* CIIC Official Crest */}
                  <div className="w-28 h-20 sm:w-36 sm:h-24 rounded-2xl bg-white p-2.5 shadow-xl flex items-center justify-center shrink-0">
                    <img
                      src="/logos/crescent-innovation-council-logo.png"
                      alt="Crescent Innovation Incubation Council (CIIC) Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 text-center md:text-right">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff8097]/20 border border-[#ff8097]/40 text-[#ff8097] text-xs font-black tracking-wider uppercase">
                    <span>🤝 Institutional Alliance</span>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black tracking-wider uppercase">
                    <span>Active Co-Incubation</span>
                  </div>
                </div>
              </div>

              {/* Main Content Area: Announcement & Exact Narrative */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white font-display tracking-tight leading-tight">
                    🤝 Building Partnerships. <br className="hidden sm:inline" />
                    <span className="text-[#ff8097]">Creating Opportunities!</span>
                  </h2>

                  <div className="space-y-4 text-slate-100 text-sm sm:text-base leading-relaxed font-normal">
                    <p className="!text-white text-base sm:text-lg font-medium leading-relaxed">
                      <strong>MASTeR Incubation Foundation (MIF)</strong>, M.A.M. College of Engineering and Technology, is delighted to announce the signing of a <strong>Co-Incubation Agreement</strong> with <strong>Crescent Innovation Incubation Council (CIIC)</strong>.
                    </p>

                    <p className="!text-slate-100 leading-relaxed">
                      This collaboration marks an important step towards strengthening our innovation and entrepreneurship ecosystem through knowledge exchange, access to new opportunities, and stronger industry connections.
                    </p>

                    <p className="!text-slate-100 leading-relaxed">
                      Together, we look forward to exploring new possibilities, nurturing innovative ideas, empowering aspiring entrepreneurs, and building a thriving startup ecosystem.
                    </p>
                  </div>

                  {/* Slogan Banner */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-[#ff8097]/40 backdrop-blur-md">
                    <p className="text-base sm:text-lg font-black !text-white tracking-wide flex items-center gap-2 font-display">
                      <span>New Partnerships. New Possibilities. Let&apos;s Grow Together! 🚀</span>
                    </p>
                  </div>
                </div>

                {/* Signing Ceremony Document Highlight */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-950 group relative">
                    <img
                      src="/images/ciic/sign-document-ciic-and-mif.jpeg"
                      alt="Signing of Co-Incubation Agreement between MASTeR Incubation Foundation (MIF) and Crescent Innovation Incubation Council (CIIC)"
                      className="w-full h-[280px] sm:h-[320px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[10px] font-bold text-[#ff8097] uppercase tracking-wider block">
                        Official Signing Event
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold truncate">
                        MIF &amp; CIIC Co-Incubation Agreement Execution
                      </h4>
                    </div>
                  </div>
                </div>
              </div>

              {/* Photo Showcase Grid: 3 Collaboration Photos */}
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">
                  Partnership Signing &amp; Delegation Gallery
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group relative">
                    <img
                      src="/images/ciic/sign-document-ciic-and-mif.jpeg"
                      alt="Co-Incubation Agreement Signing Document"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-3 bg-slate-900/90 text-xs text-slate-200">
                      <span className="font-bold text-white block">Agreement Execution</span>
                      <span className="text-[11px] text-slate-400">Formal document endorsement</span>
                    </div>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group relative">
                    <img
                      src="/images/ciic/ciic-images.jpeg"
                      alt="MIF and CIIC Leadership and Innovation Delegation"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-3 bg-slate-900/90 text-xs text-slate-200">
                      <span className="font-bold text-white block">Ecosystem Delegation</span>
                      <span className="text-[11px] text-slate-400">MIF &amp; CIIC Leadership collaboration</span>
                    </div>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group relative">
                    <img
                      src="/images/ciic/ciic-mou.jpeg"
                      alt="MoU Exchange between MIF and CIIC"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-3 bg-slate-900/90 text-xs text-slate-200">
                      <span className="font-bold text-white block">MoU Handover</span>
                      <span className="text-[11px] text-slate-400">Milestone co-incubation exchange</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4 Partnership Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/10">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[#ff8097] text-xs font-bold uppercase tracking-wider mb-1">Pillar 1</div>
                  <h4 className="text-sm font-bold !text-white mb-1">Knowledge Exchange</h4>
                  <p className="text-xs !text-slate-200">
                    Cross-institutional technical masterclasses, joint hackathons, and shared domain research.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">Pillar 2</div>
                  <h4 className="text-sm font-bold !text-white mb-1">New Opportunities</h4>
                  <p className="text-xs !text-slate-200">
                    Reciprocal incubation desk access, shared makerspaces, and expanded founder bandwidth.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">Pillar 3</div>
                  <h4 className="text-sm font-bold !text-white mb-1">Industry Connections</h4>
                  <p className="text-xs !text-slate-200">
                    Direct access to corporate enterprise partners, investor roundtables, and funding syndicates.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">Pillar 4</div>
                  <h4 className="text-sm font-bold !text-white mb-1">Startup Ecosystem</h4>
                  <p className="text-xs !text-slate-200">
                    Joint acceleration pipelines nurturing deep-tech and student ventures toward commercialization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: 5 STRATEGIC MISSION OBJECTIVES (M1 TO M5) ANIMATED ROADMAP
           ========================================================================= */}
        <MissionRoadmap />

        {/* =========================================================================
            SECTION 5: ECOSYSTEM ALLIANCES & SOCIAL CONNECT
           ========================================================================= */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl text-center md:text-left">
            <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider block">
              ENGAGE WITH THE ECOSYSTEM
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Connect With Our Active Channels
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Follow our official feeds on Instagram, LinkedIn, and Google Maps for upcoming hackathons, TANSEED grant announcements, and resident startup news.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/master_incubation_foundation/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold text-xs gap-1.5 h-10 px-5 shadow-xs">
                <span>Instagram Feed</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </a>

            <a
              href="https://in.linkedin.com/in/master-incubation-foundation-02301b446"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="border-slate-300 text-xs font-bold gap-1.5 h-10 px-5">
                <span>LinkedIn Updates</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </a>

            <a
              href="https://share.google/V18XLHgF6Rh85vNA0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="border-slate-300 text-xs font-bold gap-1.5 h-10 px-5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>Google Campus Pin</span>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
