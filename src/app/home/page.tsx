import Link from "next/link";
import HomeNav from "@/components/HomeNav";
import {
  AboutDetails,
  CompetitionsSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  IndustrySection,
  ProjectsSection,
  SkillsSection,
} from "@/components/sections";
import { accents } from "@/lib/accents";
import type { CSSProperties } from "react";

export const metadata = { title: "Home — Nethmini Rathnayake" };

const Block = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24 pt-14 first:pt-0">
    {children}
  </section>
);

export default function HomePage() {
  return (
    <div
      className="page-bg"
      style={{ "--page-tint": accents.pink.tint, "--page-tint-2": accents.sage.tint } as CSSProperties}
    >
      <HomeNav />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
        <Block id="home">
          <HeroSection level={1} />
        </Block>
        <Block id="about">
          <h2 className="mb-5 text-center font-display text-4xl sm:text-5xl">About me</h2>
          <AboutDetails />
        </Block>
        <Block id="skills">
          <SkillsSection level={2} />
        </Block>
        <Block id="projects">
          <ProjectsSection level={2} />
        </Block>
        <Block id="competitions">
          <CompetitionsSection level={2} />
        </Block>
        <Block id="industry">
          <IndustrySection level={2} />
        </Block>
        <Block id="experience">
          <ExperienceSection level={2} />
        </Block>
        <Block id="contact">
          <ContactSection level={2} />
        </Block>
      </main>
      <footer className="mx-auto max-w-6xl px-6 pb-10 text-sm text-muted">
        <Link href="/" className="underline decoration-muted/40 underline-offset-4 hover:text-ink">
          Back to the study room
        </Link>
      </footer>
    </div>
  );
}
