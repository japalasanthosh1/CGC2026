import { ArrowUpRight } from "lucide-react";
import { BROTHERHOOD_COMMUNITY } from "@/data/organisations";

export function BrotherhoodCallout({ isSectionHeading = false }: { isSectionHeading?: boolean }) {
  const HeadingTag = isSectionHeading ? "h2" : "h3";
  return (
    <div className="brotherhood-card">
      <div style={{ maxWidth: "58ch" }}>
        <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.35rem" }}>
          {BROTHERHOOD_COMMUNITY.label}
        </span>
        <HeadingTag
          id={isSectionHeading ? "brotherhood-heading" : undefined}
          style={{ margin: "0 0 0.3rem", fontSize: "clamp(1.25rem, 2vw, 1.55rem)", letterSpacing: "-0.025em" }}
        >
          {BROTHERHOOD_COMMUNITY.name}
        </HeadingTag>
        <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--cg-ink-soft)", lineHeight: 1.55 }}>
          {BROTHERHOOD_COMMUNITY.description}
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
        <a
          href={BROTHERHOOD_COMMUNITY.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn pill-btn-ink pill-btn-sm"
        >
          <span>{BROTHERHOOD_COMMUNITY.websiteLabel}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a
          href={BROTHERHOOD_COMMUNITY.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-btn pill-btn-outline pill-btn-sm"
        >
          <span>LinkedIn</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function BrotherhoodSection() {
  return (
    <section className="brotherhood-band" aria-labelledby="brotherhood-heading">
      <div className="container">
        <BrotherhoodCallout isSectionHeading />
      </div>
    </section>
  );
}
