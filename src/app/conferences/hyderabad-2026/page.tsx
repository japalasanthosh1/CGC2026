import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";
import { ClosingPartnerSection } from "@/components/ClosingPartnerSection";
import { HyderabadCaseStudyClient } from "@/components/HyderabadCaseStudyClient";
import { ActionLink } from "@/components/ActionLink";
import { OfficialPartnersSection } from "@/components/OfficialPartnersSection";

export const metadata: Metadata = {
  title: "Hyderabad 2026 Retrospective",
  description:
    "Retrospective for Common Ground — Hyderabad 2026 on 25 July 2026 at Microsoft IDC, Hyderabad with ~250 professionals.",
};

export default function Hyderabad2026Page() {
  return (
    <>
      {/* Obsidian Exhibition Opening */}
      <section className="hyd-exhibition" style={{ paddingTop: "8rem" }}>
        <div className="container">
          <div className="hyd-exhibition-header" style={{ paddingBottom: "2.5rem" }}>
            <div>
              <span className="mono-tag" style={{ color: "#93c5fd", display: "block", marginBottom: "0.75rem" }}>
                25 July 2026 · Microsoft IDC, Hyderabad
              </span>
              <h1 className="hero-headline" style={{ color: "#ffffff", maxWidth: "15ch", margin: "0 0 1rem" }}>
                Common Ground <span style={{ color: "#60a5fa" }}>Hyderabad 2026.</span>
              </h1>
              <p style={{ margin: "0 0 1.75rem", color: "rgba(255,255,255,0.74)", fontSize: "1.06rem", maxWidth: "52ch" }}>
                Around 250 engineers, founders, and enterprise leaders met for keynotes, a five-speaker panel, and live floor Q&amp;A at Microsoft IDC.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                <ActionLink href="https://lnkd.in/p/dzEkcgUs" variant="blue" size="lg" external>
                  Official LinkedIn Coverage
                </ActionLink>
                <a
                  href="#archive"
                  className="pill-btn pill-btn-lg"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "#ffffff",
                    border: "1px solid rgba(255,255,255,0.18)",
                  }}
                >
                  <span>Explore 9-Photo Archive</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="hyd-ledger" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1.5rem" }}>
              <div className="hyd-ledger-cell">
                <span className="hyd-ledger-label">Date</span>
                <span className="hyd-ledger-value">25 July 2026</span>
              </div>
              <div className="hyd-ledger-cell">
                <span className="hyd-ledger-label">Venue Partner</span>
                <span className="hyd-ledger-value">Microsoft IDC</span>
              </div>
              <div className="hyd-ledger-cell">
                <span className="hyd-ledger-label">Title Sponsor</span>
                <span className="hyd-ledger-value">Vested Finance</span>
              </div>
              <div className="hyd-ledger-cell">
                <span className="hyd-ledger-label">In the Room</span>
                <span className="hyd-ledger-value">~250 Professionals</span>
              </div>
            </div>
          </div>

          <figure
            style={{
              margin: "2.25rem 0 0",
              borderRadius: "20px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "#070a10",
            }}
          >
            <img
              src="/assets/archive/webp/hyderabad-2026-auditorium-full-1440.webp"
              alt="Full auditorium at Microsoft IDC Hyderabad during Common Ground 2026."
              width={1024}
              height={682}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <figcaption
              style={{
                padding: "1rem 1.35rem",
                borderTop: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "0.75rem",
                fontSize: "0.86rem",
                color: "rgba(255,255,255,0.75)",
              }}
            >
              <span>Main auditorium at Microsoft IDC, Hyderabad.</span>
              <span className="mono-tag" style={{ color: "#93c5fd" }}>Opening Plate · 01 / 09</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <OfficialPartnersSection />
      <HyderabadCaseStudyClient />

      {/* Complete Interactive Archive */}
      <section className="band-section" id="archive" style={{ background: "var(--cg-surface)", borderTop: "1px solid var(--cg-border)" }}>
        <div className="container">
          <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.5rem" }}>
            Full Documentation
          </span>
          <h2 className="section-heading" style={{ marginBottom: "1.75rem" }}>
            Complete 9-frame archive
          </h2>
          <ArchiveExplorer />
        </div>
      </section>

      <ClosingPartnerSection />
    </>
  );
}
