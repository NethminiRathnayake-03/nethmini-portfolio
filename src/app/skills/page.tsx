import SiteShell from "@/components/SiteShell";
import { SkillsSection } from "@/components/sections";

export const metadata = { title: "Key skills — Nethmini Rathnayake" };

export default function Page() {
  return (
    <SiteShell current="/skills" accent="sage" accent2="mustard">
      <SkillsSection />
    </SiteShell>
  );
}
