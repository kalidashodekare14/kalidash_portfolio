import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { BlogSection } from "@/components/blog/BlogSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <div id="top" className="min-h-full bg-(--bg-canvas)">
        <Navbar />
        <main className="overflow-x-clip">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <TechStackSection />
          <EducationSection />
          <BlogSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
