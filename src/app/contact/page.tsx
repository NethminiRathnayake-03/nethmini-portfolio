import SiteShell from "@/components/SiteShell";
import { ContactSection } from "@/components/sections";

export const metadata = { title: "Get in touch — Nethmini Rathnayake" };

export default function Page() {
  return (
    <SiteShell current="/contact" accent="pink" accent2="sage">
      <ContactSection />
    </SiteShell>
  );
}
