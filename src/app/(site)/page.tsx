import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import About from "@/components/home/About";
import FeaturedWork from "@/components/home/FeaturedWork";
import Currently from "@/components/home/Currently";
import JournalAndLens from "@/components/home/JournalAndLens";
import HomeCTA from "@/components/home/HomeCTA";
import SectionRail from "@/components/home/SectionRail";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechMarquee />
      <About />
      <FeaturedWork />
      <Currently />
      <JournalAndLens />
      <HomeCTA />
      <SectionRail />
    </main>
  );
}
