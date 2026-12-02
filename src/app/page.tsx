import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { DisciplinesSection } from "@/components/DisciplinesSection";
import { AboutSection } from "@/components/AboutSection";
import { ToolsSection } from "@/components/ToolsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-white dark:bg-[#0D1510]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MarqueeBanner />
        <DisciplinesSection />
        <AboutSection />
        <ToolsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
