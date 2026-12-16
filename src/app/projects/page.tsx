import SiteShell from "@/components/SiteShell";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "Projects — Nethmini Rathnayake" };

export default function ProjectsPage() {
  return (
    <SiteShell current="/projects" accent="plum" accent2="pink">
      <section style={toneStyle("plum")} className="panel p-6 sm:p-10">
        <div className="text-center">
          <h1 className="font-display text-4xl sm:text-5xl">My Projects</h1>
          <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-[var(--solid)]" />
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
            Client systems, team platforms and solo products. Open any project to watch the video,
            see the screens and read what I owned.
          </p>
        </div>
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
