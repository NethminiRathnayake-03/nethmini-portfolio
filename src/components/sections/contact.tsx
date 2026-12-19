import { Download, Mail, MapPin, Phone } from "lucide-react";
import { siGithub } from "simple-icons";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/content";
import { toneStyle } from "@/lib/accents";
import { H, Rule, type Level } from "./shared";

const LinkedInGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="#0A66C2">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

export function ContactSection({ level = 1 }: { level?: Level }) {
  const pills = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, bg: "#cfeccf" },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone, bg: "#f7e7a8" },
    { label: "Location", value: profile.location, href: undefined, Icon: MapPin, bg: "#cfe0f3" },
  ];
  const socials = [
    { label: "GitHub", href: profile.links.github, glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="#181717"><path d={siGithub.path} /></svg>
    ) },
    { label: "LinkedIn", href: profile.links.linkedin, glyph: <LinkedInGlyph /> },
  ];

  return (
    <section style={toneStyle("pink")} className="panel p-6 sm:p-10">
      <span className="blob left-[-30px] top-[40%] h-24 w-24 bg-white/40" />
      <span className="blob bottom-8 right-[-20px] h-20 w-20 bg-[#fbe9a0]/80" />
      <span className="blob right-[12%] top-[6%] h-12 w-12 bg-[#cfeccf]" />
      <div className="relative text-center">
        <H level={level} className="font-display text-4xl sm:text-6xl">
          Get In Touch
        </H>
        <Rule />
        <p className="mx-auto mt-5 inline-flex items-center gap-2.5 rounded-full bg-white/75 px-4 py-2 text-sm shadow-[inset_0_2px_0_#fff,0_10px_16px_-10px_rgba(60,40,20,0.5)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2f9e6e] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2f9e6e]" />
          </span>
          Open to software engineering and full-stack internships
        </p>
      </div>

      <div className="relative mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <h3 className="font-display text-3xl">Let&apos;s Connect</h3>
          <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink/80">
            I&apos;m always happy to talk about interesting ideas, projects and teams. Send a message, or reach me
            directly.
          </p>
          <ul className="mt-7 space-y-3">
            {pills.map(({ label, value, href, Icon, bg }) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/70">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wide text-ink/55">{label}</span>
                    <span className="block break-words text-[16px] font-medium">{value}</span>
                  </span>
                </>
              );
              const cls =
                "flex items-center gap-4 rounded-full px-4 py-3 shadow-[inset_0_2px_0_rgba(255,255,255,0.7),0_14px_22px_-14px_rgba(60,40,20,0.55)]";
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className={`${cls} transition-transform hover:-translate-y-0.5`} style={{ background: bg }}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls} style={{ background: bg }}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-3xl bg-white px-4 py-3.5 font-medium shadow-[inset_0_2px_0_#fff,0_14px_20px_-12px_rgba(60,40,20,0.55)] transition-transform hover:-translate-y-1"
              >
                {s.glyph}
                {s.label}
              </a>
            ))}
          </div>
          <a href="/resume.pdf" download className="btn btn-ghost mt-4 w-full">
            <Download size={16} aria-hidden="true" /> Download CV
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm to={profile.email} />
        </Reveal>
      </div>
    </section>
  );
}
