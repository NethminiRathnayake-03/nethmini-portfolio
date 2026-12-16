import SiteShell from "@/components/SiteShell";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/content";

export const metadata = { title: "Projects — Nethmini Rathnayake" };

export default function ProjectsPage() {
  return (
    <SiteShell current="/projects" accent="blue" accent2="clay">
      <section className="soft soft-white p-7 sm:p-10">
        <h1 className="font-display text-4xl sm:text-5xl">Things I&apos;ve built</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/75">
          Client systems, team platforms and solo products. Open any project to watch the video,
          see the screens and read what I owned.
        </p>
      </section>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </SiteShell>
  );
}
