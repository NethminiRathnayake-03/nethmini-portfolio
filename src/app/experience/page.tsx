import SiteShell from "@/components/SiteShell";
import { ExperienceSection } from "@/components/sections";

export const metadata = { title: "Experience & certificates — Nethmini Rathnayake" };

export default function Page() {
  return (
    <SiteShell current="/experience" accent="mustard" accent2="blue">
      <ExperienceSection />
    </SiteShell>
  );
}
