import { Download, Mail, MapPin, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/content";
import { toneStyle } from "@/lib/accents";

export const metadata = { title: "Get in touch — Nethmini Rathnayake" };

export default function ContactPage() {
  const pills = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, bg: "#cfeccf" },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone, bg: "#f7e7a8" },
    { label: "Location", value: profile.location, href: undefined, Icon: MapPin, bg: "#cfe0f3" },
  ];
  return (
    <SiteShell current="/contact" accent="pink" accent2="sage">
      <section style={toneStyle("pink")} className="panel p-6 sm:p-10">
        <span className="blob left-[-30px] top-[40%] h-24 w-24 bg-white/40" />
        <span className="blob bottom-8 right-[-20px] h-20 w-20 bg-[#fbe9a0]/80" />
        <div className="relative text-center">
          <h1 className="font-display text-4xl sm:text-5xl">Get In Touch</h1>
          <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-[var(--solid)]" />
        </div>

        <div className="relative mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h2 className="font-display text-3xl">Let&apos;s Connect</h2>
            <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink/80">
              I&apos;m open to software engineering and full-stack internships, and always happy to
              talk about interesting ideas. Feel free to reach out.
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

            <div className="mt-7 flex flex-wrap gap-3">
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
          </div>

          <ContactForm to={profile.email} />
        </div>
      </section>
    </SiteShell>
  );
}
