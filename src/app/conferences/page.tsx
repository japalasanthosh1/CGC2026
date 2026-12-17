import type { Metadata } from "next";
import { OfficialPartnersSection } from "@/components/OfficialPartnersSection";
import { InitiativesSection } from "@/components/InitiativesSection";
import { ActionLink } from "@/components/ActionLink";

export const metadata: Metadata = {
  title: "Conferences",
  description:
    "Explore Common Ground’s completed Hyderabad 2026 conference and upcoming 2027 initiatives.",
};

export default function ConferencesPage() {
  return (
    <>
      <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 4rem" }}>
        <div className="container">
          <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
            Conferences
          </span>
          <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
            Conferences built around <span className="brand-accent-green">real work.</span>
          </h1>
          <p className="hero-subcopy" style={{ maxWidth: "56ch" }}>
            From July 2026 at Microsoft IDC, Hyderabad to what comes next in 2027.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
            <ActionLink href="/conferences/hyderabad-2026" variant="ink" size="lg">
              Explore Hyderabad 2026
            </ActionLink>
            <ActionLink href="/gallery" variant="outline" size="lg">
              Browse Archive
            </ActionLink>
          </div>
        </div>
      </section>

      <OfficialPartnersSection />
      <InitiativesSection />
    </>
  );
}
