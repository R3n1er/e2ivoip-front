"use client";

import { HomepageHeroSectionSimple } from "@/components/homepage-hero-section-simple";
import { TransformationSection } from "@/components/transformation-section";
import { ServicesSectionSimple } from "@/components/services-section-simple";
import { AboutSectionSimple } from "@/components/about-section-simple";
import { LiensTerritoires } from "@/components/territoires/liens-territoires";
import { ContactSectionSimple } from "@/components/contact-section-simple";

export function HomePageContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-ui-surface to-white">
      <div className="relative">
        <HomepageHeroSectionSimple />
        <TransformationSection />
        <AboutSectionSimple />
        <ServicesSectionSimple />
        <LiensTerritoires sujet="Téléphonie IP" />
        <ContactSectionSimple />
      </div>
    </div>
  );
}
