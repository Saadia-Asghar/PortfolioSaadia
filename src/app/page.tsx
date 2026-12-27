import { Availability } from "@/components/availability";
import { Contact } from "@/components/contact";
import { DesignStudio } from "@/components/design-studio";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Glance } from "@/components/glance";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Medals } from "@/components/medals";
import { Progress } from "@/components/progress";
import { Reels } from "@/components/reels";
import { Research } from "@/components/research";
import { Roles } from "@/components/roles";
import { SectionRail } from "@/components/section-rail";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-[#dff25a] focus:px-4 focus:py-2 focus:text-[#1a1228]"
      >
        Skip to work
      </a>
      <Progress />
      <Header />
      <SectionRail />
      <main>
        <Hero />
        <Availability />
        <Glance />
        <Marquee />
        <Medals />
        <Work />
        <Research />
        <Experience />
        <DesignStudio />
        <Reels />
        <Roles />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
