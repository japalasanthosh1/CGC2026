import type { Metadata } from "next";
import { LeadershipSection } from "@/components/LeadershipSection";
import { ClosingPartnerSection } from "@/components/ClosingPartnerSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Common Ground is a professional technology and industry community connecting engineers, founders, and enterprise leaders in person.",
};

export default function AboutPage() {
  return (
    <>
      <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 4rem" }}>
        <div className="container subpage-editorial-hero">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
              About Common Ground
            </span>
            <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
              Built at the <span className="brand-accent-text">intersection.</span>
            </h1>
            <p className="hero-subcopy" style={{ maxWidth: "58ch", marginBottom: 0 }}>
              An innovation forum &amp; ecosystem incubating startups, connecting founders with capital, and convening engineers, enterprises, and researchers in the same room.
            </p>
          </div>
          <div className="subpage-editorial-plate">
            <img
              src="/assets/editorial/hero-forum.jpg"
              alt="Architectural view of Common Ground conference auditorium and collaborative roundtable courtyard."
              width={1248}
              height={832}
            />
          </div>
        </div>
      </section>

      <section className="band-section" style={{ background: "var(--cg-surface)", borderBlock: "1px solid var(--cg-border)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "1.25rem",
            }}
          >
            <div style={{ padding: "1.65rem", borderRadius: "20px", background: "var(--cg-canvas)", border: "1px solid var(--cg-border)" }}>
              <span className="mono-tag" style={{ color: "var(--cg-blue)" }}>01 · Industry Forums</span>
              <h2 style={{ fontSize: "1.28rem", margin: "0.65rem 0 0.5rem" }}>Conferences &amp; Panels</h2>
              <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.92rem" }}>
                In-person technical gatherings and executive roundtables built for engineers, founders, and enterprise teams.
              </p>
            </div>
            <div style={{ padding: "1.65rem", borderRadius: "20px", background: "var(--cg-canvas)", border: "1px solid var(--cg-border)" }}>
              <span className="mono-tag" style={{ color: "var(--cg-green)" }}>02 · Incubation &amp; AI</span>
              <h2 style={{ fontSize: "1.28rem", margin: "0.65rem 0 0.5rem" }}>Startups &amp; Applied Innovation</h2>
              <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.92rem" }}>
                Incubating technical founders from early prototype through architecture review, design validation, and launch.
              </p>
            </div>
            <div style={{ padding: "1.65rem", borderRadius: "20px", background: "var(--cg-canvas)", border: "1px solid var(--cg-border)" }}>
              <span className="mono-tag" style={{ color: "var(--cg-blue)" }}>03 · Investor Connect</span>
              <h2 style={{ fontSize: "1.28rem", margin: "0.65rem 0 0.5rem" }}>Capital &amp; Enterprise Pilots</h2>
              <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.92rem" }}>
                Direct introductions linking promising early ventures with angel operators, institutional investors, and global teams.
              </p>
            </div>
            <div style={{ padding: "1.65rem", borderRadius: "20px", background: "var(--cg-canvas)", border: "1px solid var(--cg-border)" }}>
              <span className="mono-tag" style={{ color: "var(--cg-green)" }}>04 · First Wave</span>
              <h2 style={{ fontSize: "1.28rem", margin: "0.65rem 0 0.5rem" }}>Student Initiative</h2>
              <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.92rem" }}>
                A focused initiative partnering directly with students to ship practical AI products alongside practitioners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LeadershipSection />
      <ClosingPartnerSection />
    </>
  );
}
