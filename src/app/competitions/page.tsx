import SiteShell from "@/components/SiteShell";
import { CompetitionsSection } from "@/components/sections";

export const metadata = { title: "Competitions — Nethmini Rathnayake" };

export default function Page() {
  return (
    <SiteShell current="/competitions" accent="clay" accent2="blue">
      <CompetitionsSection />
    </SiteShell>
  );
}
