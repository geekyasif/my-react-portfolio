import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AboutSection } from "../components/sections/AboutSection";
import { ContactSection } from "../components/sections/ContactSection";
import { ExperienceSection } from "../components/sections/ExperienceSection";
import { HeroSection } from "../components/sections/HeroSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { StackSection } from "../components/sections/StackSection";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [hash]);

  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <StackSection />
      <ServicesSection />
      <ContactSection />
    </main>
  );
}

export default Home;
