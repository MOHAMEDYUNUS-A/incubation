"use client";

import React from "react";
import SplashScreen from "@/components/ui/SplashScreen";
import Hero from "@/components/hero/Hero";
import WelcomeSection from "@/components/sections/WelcomeSection";
import DisruptiveEpicenter from "@/components/sections/DisruptiveEpicenter";
import EcosystemImpact from "@/components/sections/EcosystemImpact";
import InfrastructureDetails from "@/components/sections/InfrastructureDetails";
import FocusAreas from "@/components/sections/FocusAreas";
import CampusPhotoGallery from "@/components/sections/CampusPhotoGallery";
import JoinUsEcosystem from "@/components/sections/JoinUsEcosystem";
import EventsNews from "@/components/sections/EventsNews";
import BrochureOverviewSection from "@/components/sections/BrochureOverviewSection";
import ApplicationCTA from "@/components/sections/ApplicationCTA";

export default function HomePage() {
  return (
    <>
      <SplashScreen />

      <div className="flex flex-col min-h-screen">
        <Hero />
        <WelcomeSection />
        <DisruptiveEpicenter />
        <EcosystemImpact />
        <InfrastructureDetails />
        <FocusAreas />
        <CampusPhotoGallery />
        <JoinUsEcosystem />
        <EventsNews />
        <BrochureOverviewSection />
        <ApplicationCTA />
      </div>
    </>
  );
}
