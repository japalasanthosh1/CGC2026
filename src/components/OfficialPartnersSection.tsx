import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { OFFICIAL_PARTNERS_2026 } from "@/data/organisations";

export function OfficialPartnersSection() {
  return (
    <section className="partners-band" aria-labelledby="official-partners-heading">
      <div className="container">
        <div className="partners-header-row">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.35rem" }}>
              Hyderabad 2026 · Official Partners
            </span>
            <h2
              id="official-partners-heading"
              style={{ fontSize: "clamp(1.65rem, 2.6vw, 2.25rem)", margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Official conference partners
            </h2>
          </div>
          <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.94rem" }}>
            Venue partner and title sponsor for 25 July 2026 at Microsoft IDC.
          </p>
        </div>

        <div className="official-partners-grid">
          {OFFICIAL_PARTNERS_2026.map((partner, idx) => (
            <article className="official-partner-panel" key={partner.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                <span className={`partner-designation ${idx === 0 ? "designation-blue" : "designation-green"}`}>
                  {partner.designation}
                </span>
                <span className="mono-tag" style={{ color: "var(--cg-ink-muted)" }}>
                  {partner.edition}
                </span>
              </div>

              <div className="partner-logo-lockup">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="partner-logo-img"
                />
              </div>

              <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.9rem", lineHeight: 1.5 }}>
                {partner.description}
              </p>
            </article>
          ))}

          <article className="official-partner-summary-card">
            <div>
              <span className="mono-tag" style={{ color: "#93c5fd", display: "block", marginBottom: "0.45rem" }}>
                Execution &amp; Sponsorship
              </span>
              <h3 style={{ fontSize: "1.2rem", margin: "0 0 0.45rem", letterSpacing: "-0.02em", color: "#ffffff" }}>
                Partner on Vision 2027
              </h3>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "rgba(255,255,255,0.74)", lineHeight: 1.5 }}>
                Corporate venue hosting, title sponsorships, and technical speaker alignment.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "1rem" }}>
              <Link href="/partnerships" className="pill-btn pill-btn-blue pill-btn-sm">
                <span>Discuss Partnership</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/conferences/hyderabad-2026"
                className="pill-btn pill-btn-sm"
                style={{ background: "rgba(255,255,255,0.1)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <span>Recap</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
