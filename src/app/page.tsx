import { Hero } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about-section";
import { ServicesBento } from "@/components/sections/services-bento";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesBento />
      <ProjectsShowcase />
    </>
  );
}
