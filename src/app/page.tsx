import React from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { ProjectsGallery } from "@/components/sections/ProjectsGallery";
import { BusinessVentures } from "@/components/sections/BusinessVentures";
import { TechnicalSkills } from "@/components/sections/TechnicalSkills";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ExperienceTimeline />
      <ProjectsGallery />
      <BusinessVentures />
      <TechnicalSkills />
      <Contact />
    </>
  );
}
