import Link from "next/link";
import { ArrowUpRight, Landmark } from "lucide-react";
import { LEADERSHIP_PROFILES } from "@/data/leadership";
import { PlayfulCard, Reveal } from "./MotionPrimitives";

const RESPONSIBILITIES: Record<string, { initials: string; focus: string; scope: string }> = {
  "santhosh-japala": {
    initials: "SJ",
    focus: "AI Engineering · Technical Curriculum & Speaker Programme · Conference Chair",
    scope:
      "Chairs Common Ground, designs the AI engineering and technical curriculum, curates speaker programmes, and leads industry partnerships.",
  },
  "guna-abhiram-bondada": {
    initials: "GB",
    focus: "AI Engineering · Technical Curriculum & Speaker Programme",
    scope:
      "Brings Senior AI Engineering experience at Teradata and Microsoft into applied AI architecture sessions, technical curriculum, and speaker programmes.",
  },
};

export function LeadershipSection() {
  return (
    <section className="band-section" id="leadership" aria-labelledby="leadership-heading">
      <div className="container">
        <Reveal className="leadership-intro">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.6rem" }}>
              Leadership
            </span>
            <h2 id="leadership-heading" className="section-heading" style={{ marginBottom: 0 }}>
              Built and led by practitioners.
            </h2>
          </div>

          <div style={{ display: "grid", gap: "1rem", justifyItems: "start" }}>
            <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--cg-ink-soft)" }}>
              Common Ground is run directly by its founders across technical curriculum design, speaker curation, and industry execution—from Hyderabad 2026 at Microsoft IDC into 2027.
            </p>
            <Link
              href="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                fontWeight: 600,
                color: "var(--cg-blue)",
                textDecoration: "none",
              }}
            >
              <span>About Common Ground</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="leadership-grid">
          {LEADERSHIP_PROFILES.map((leader) => {
            const meta = RESPONSIBILITIES[leader.id];
            const accentColor = leader.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)";
            return (
              <PlayfulCard className="leader-panel" key={leader.id}>
                <div style={{ display: "flex", alignItems: "center", gap: "1.1rem", marginBottom: "1.25rem" }}>
                  <div className="leader-avatar">
                    <img
                      src={leader.avatar}
                      alt={`${leader.name}, ${leader.role}`}
                      width={76}
                      height={76}
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <span className="mono-tag" style={{ color: accentColor, display: "block", marginBottom: "0.25rem" }}>
                      {leader.role}
                    </span>
                    <h3 style={{ fontSize: "1.6rem", margin: 0, letterSpacing: "-0.025em" }}>{leader.name}</h3>
                  </div>
                </div>

                <p style={{ margin: "0 0 0.65rem", fontSize: "0.94rem", fontWeight: 600, color: "var(--cg-ink)" }}>
                  {leader.credentials}
                </p>

                {leader.logos.length > 0 && (
                  <div className="leader-org-badges" aria-label={`${leader.name} organisations`}>
                    {leader.logos.map((org) => (
                      <div className="leader-org-pill" key={`${leader.id}-${org.name}`}>
                        {org.src ? (
                          <img
                            src={org.src}
                            alt={org.name}
                            className="leader-org-logo"
                          />
                        ) : (
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.04em", color: "#0f294a" }}>
                            <Landmark size={14} aria-hidden="true" style={{ color: "var(--cg-blue)" }} />
                            <span>{org.name}</span>
                          </span>
                        )}
                        <span className="leader-org-tag">{org.tag}</span>
                      </div>
                    ))}
                  </div>
                )}

                {meta && (
                  <>
                    <p style={{ margin: "0 0 0.9rem", fontSize: "0.94rem", color: "var(--cg-ink-soft)" }}>
                      {meta.scope}
                    </p>
                      <span className="mono-tag" style={{ color: "var(--cg-ink-muted)", display: "block" }}>
                        {meta.focus}
                      </span>
                    </>
                  )}
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    marginTop: "0.85rem",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    color: accentColor,
                    textDecoration: "none",
                  }}
                >
                  <span>LinkedIn profile</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </PlayfulCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
