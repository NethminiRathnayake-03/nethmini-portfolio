import SiteShell from "@/components/SiteShell";
import { ProjectsSection } from "@/components/sections";

export const metadata = { title: "Projects — Nethmini Rathnayake" };

export default function Page() {
  return (
    <SiteShell current="/projects" accent="plum" accent2="pink">
      <ProjectsSection />
    </SiteShell>
  );
}
