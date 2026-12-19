import ProjectsExplorer, { type ProjectItem } from "@/components/ProjectsExplorer";
import { projects } from "@/data/content";
import { logosForStack } from "@/lib/techLogos";
import { SectionHero, type Level } from "./shared";

export function ProjectsSection({ level = 1 }: { level?: Level }) {
  const items: ProjectItem[] = projects.map((p) => {
    const t = p.type.toLowerCase();
    const tags: string[] = [];
    if (t.includes("client")) tags.push("client");
    if (t.includes("team")) tags.push("team");
    if (t.includes("individual")) tags.push("solo");
    if (t.includes("business")) tags.push("business");
    if (p.videos.length) tags.push("video");
    return { p, tags, logos: logosForStack(p.stack) };
  });
  const videos = projects.reduce((n, p) => n + p.videos.length, 0);

  return (
    <>
      <SectionHero
        level={level}
        title="My Projects"
        sub="Client systems, team platforms and solo products. Open any project to watch the video, see the screens and read what I owned."
        gradient="linear-gradient(135deg,#e6d4f5,#d6dcfb 50%,#ffd6e4)"
        solid="#8a55c9"
        blobs={["#cfeccf", "#fbe9a0", "#ffc9d9"]}
        stats={[
          { n: projects.length, t: "projects", bg: "#d8d2f6" },
          { n: videos, t: "videos", bg: "#ffd1de" },
          { n: projects.filter((p) => p.type.toLowerCase().includes("client")).length, t: "live client system", bg: "#cfeccf" },
        ]}
      >
        <div className="mt-9">
          <ProjectsExplorer items={items} />
        </div>
      </SectionHero>
    </>
  );
}
