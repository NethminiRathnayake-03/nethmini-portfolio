import SiteShell from "@/components/SiteShell";
import { IndustrySection } from "@/components/sections";

export const metadata = { title: "Industry cooperation — Nethmini Rathnayake" };

export default function Page() {
  return (
    <SiteShell current="/industry" accent="sage" accent2="blue">
      <IndustrySection />
    </SiteShell>
  );
}
