import { Download, Mail, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { profile } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "Contact — Nethmini Rathnayake" };

const rows = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone },
];

export default function ContactPage() {
  return (
    <SiteShell current="/contact" accent="sage" accent2="plum">
      <section style={toneStyle("sage")} className="soft p-7 sm:p-10">
        <h1 className="font-display text-4xl sm:text-5xl">Let&apos;s talk</h1>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/80">
          I&apos;m open to software engineering and full-stack internships. Email is the quickest
          way to reach me.
        </p>

        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {rows.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                className="flex items-center gap-4 rounded-3xl bg-white/80 p-5 transition-transform hover:-translate-y-0.5"
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-full"
                  style={{ background: "var(--tint)", color: "var(--deep)" }}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-ink/60">{label}</span>
                  <span className="break-all text-lg">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            LinkedIn
          </a>
          <a href="/resume.pdf" download className="btn btn-ghost">
            <Download size={16} aria-hidden="true" /> Download CV
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
