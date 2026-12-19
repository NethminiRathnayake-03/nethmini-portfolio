import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { profile } from "@/data/content";
import { toneStyle } from "@/lib/accents";
import { H, type Level } from "./shared";

const heroPills = [
  { t: "Software Engineer Intern", bg: "#cfeccf" },
  { t: "Full-Stack & AI", bg: "#d8d2f6" },
  { t: profile.location, bg: "#f7e7a8" },
];

export function HeroSection({ level = 1 }: { level?: Level }) {
  return (
    <section style={toneStyle("pink")} className="panel p-6 sm:p-10 lg:p-14">
      <span className="blob right-[6%] top-[8%] h-16 w-16 bg-[#cfeccf]" />
      <span className="blob bottom-[10%] left-[3%] h-14 w-14 bg-[#fbe9a0]" />
      <span className="blob right-[2%] bottom-[14%] h-20 w-20 bg-[#d8d2f6]" />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <H level={level} className="font-display text-5xl leading-[1.05] sm:text-6xl">
            Hi, I&apos;m
            <br />
            Nethmini
          </H>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/80">{profile.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/projects" className="btn !bg-ink !text-bg !border-ink">
              View my work
            </Link>
            <Link href="/contact" className="btn btn-ghost !text-ink !border-ink/40">
              Contact me
            </Link>
            <a href="/resume.pdf" download className="btn btn-ghost !text-ink !border-ink/40">
              <Download size={16} aria-hidden="true" /> CV
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {heroPills.map((p) => (
              <li
                key={p.t}
                className="rounded-full px-4 py-2 text-sm shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_10px_16px_-10px_rgba(60,40,20,0.5)]"
                style={{ background: p.bg }}
              >
                {p.t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[34px] border-[7px] border-white bg-white shadow-[0_30px_44px_-24px_rgba(90,30,60,0.6)]">
            <Image
              src={profile.photo}
              alt={`${profile.name} in a black blazer`}
              fill
              sizes="340px"
              className="object-cover object-[50%_20%]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
