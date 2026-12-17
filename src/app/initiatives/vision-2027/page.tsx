import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";

export const metadata: Metadata = {
  title: "Vision 2027",
  description:
    "Common Ground Vision 2027 — upcoming technology and leadership conference in Hyderabad.",
};

export default function Vision2027Page() {
  return (
    <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 5rem" }}>
      <div className="container">
        <div className="subpage-editorial-hero" style={{ marginBottom: "3rem" }}>
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
              Upcoming Conference · 2027
            </span>
            <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
              Common Ground <span className="brand-accent-text">Vision 2027.</span>
            </h1>
            <p className="hero-subcopy" style={{ maxWidth: "58ch" }}>
              Returning to Hyderabad in 2027 for software engineers, founders, and enterprise teams. Dates, venue, and sponsors will be shared once confirmed.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
              <ActionLink href="/contact?interest=Corporate+sponsorships" variant="blue" size="lg">
                Partner With Us
              </ActionLink>
              <ActionLink href="/conferences/hyderabad-2026" variant="outline" size="lg">
                Review Hyderabad 2026
              </ActionLink>
            </div>
          </div>

          <div className="subpage-editorial-plate">
            <img
              src="/assets/editorial/vision-stage.jpg"
              alt="Architectural keynote amphitheater stage for Common Ground Vision 2027."
              width={1344}
              height={756}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "1.25rem",
          }}
        >
          <div style={{ padding: "1.75rem", borderRadius: "22px", background: "var(--cg-surface)", border: "1px solid var(--cg-border)" }}>
            <span className="mono-tag" style={{ color: "var(--cg-blue)" }}>Status</span>
            <h2 style={{ fontSize: "1.25rem", margin: "0.5rem 0" }}>Upcoming Edition</h2>
            <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.92rem" }}>
              Building on our completed July 2026 conference at Microsoft IDC, Hyderabad.
            </p>
          </div>
          <div style={{ padding: "1.75rem", borderRadius: "22px", background: "var(--cg-surface)", border: "1px solid var(--cg-border)" }}>
            <span className="mono-tag" style={{ color: "var(--cg-green)" }}>Collaboration</span>
            <h2 style={{ fontSize: "1.25rem", margin: "0.5rem 0" }}>Open for 2027 Partners</h2>
            <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.92rem" }}>
              Welcoming sponsor, venue and speaker participation enquiries for the 2027 programme.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
