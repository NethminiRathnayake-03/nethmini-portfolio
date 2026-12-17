import SiteShell from "@/components/SiteShell";
import { AboutDetails, HeroSection } from "@/components/sections";

export const metadata = { title: "About — Nethmini Rathnayake" };

export default function AboutPage() {
  return (
    <SiteShell current="/about" accent="pink" accent2="plum">
      <HeroSection />
      <div className="mt-6">
        <AboutDetails />
      </div>
    </SiteShell>
  );
}
