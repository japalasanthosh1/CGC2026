"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { ActionLink } from "./ActionLink";
import { PlayfulCard } from "./MotionPrimitives";

const COLLABORATION_AREAS = [
  {
    title: "Conference sponsorships",
    detail: "Title sponsorship, on-site branding, and executive access.",
  },
  {
    title: "Technical sessions",
    detail: "Keynotes, deep-dive workshops, and AI architecture talks.",
  },
  {
    title: "Student initiative (First Wave)",
    detail: "Partnering with student groups for applied AI engineering cohorts.",
  },
  {
    title: "Cross-border collaboration",
    detail: "Business chambers, delegations, and international exchanges.",
  },
  {
    title: "Founder & investor rooms",
    detail: "Connecting builders, early-stage teams, and operators.",
  },
  {
    title: "Venue & ecosystem hosting",
    detail: "Enterprise offices and multi-company industry gatherings.",
  },
];

export function ClosingPartnerSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("commonground2026team@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="band-section"
      style={{
        background: "var(--cg-canvas)",
        borderTop: "1px solid var(--cg-border)",
      }}
      aria-labelledby="closing-partner-heading"
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.65rem" }}>
              Partnerships
            </span>
            <h2 id="closing-partner-heading" className="section-heading">
              Work with us.
            </h2>
            <p className="section-sub" style={{ marginBottom: "2rem" }}>
              Incubate a venture, connect with investors and operators, sponsor an upcoming forum, or join our active member channels.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center", marginBottom: "1.35rem" }}>
              <ActionLink href="/partnerships" variant="blue" size="lg">
                Partner With Us
              </ActionLink>
              <ActionLink href="https://chat.whatsapp.com/DRmH1cwsyE5GbYtKG1bvWS" variant="ink" size="lg" external>
                Join WhatsApp Community
              </ActionLink>
              <ActionLink href="https://www.linkedin.com/company/commongroundcommunity/" variant="outline" size="lg" external>
                LinkedIn Page
              </ActionLink>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
              <a
                href="mailto:commonground2026team@gmail.com"
                style={{ fontWeight: 600, color: "var(--cg-ink)", textDecoration: "underline", textUnderlineOffset: "4px" }}
              >
                commonground2026team@gmail.com
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="pill-btn pill-btn-outline pill-btn-sm"
                style={{ padding: "0.35rem 0.75rem" }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy email"}</span>
              </button>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 225px), 1fr))",
              gap: "0.85rem",
            }}
          >
            {COLLABORATION_AREAS.map((area, i) => (
              <PlayfulCard key={area.title}>
                <div
                  style={{
                    padding: "1.15rem 1.25rem",
                    borderRadius: "16px",
                    background: "var(--cg-surface)",
                    border: "1px solid var(--cg-border)",
                    display: "grid",
                    gap: "0.35rem",
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: "0.96rem", fontWeight: 600 }}>{area.title}</strong>
                    <span className="mono-tag" style={{ color: i % 2 === 0 ? "var(--cg-blue)" : "var(--cg-green)" }}>
                      0{i + 1}
                    </span>
                  </div>
                  <span style={{ fontSize: "0.86rem", color: "var(--cg-ink-soft)", lineHeight: 1.45 }}>
                    {area.detail}
                  </span>
                </div>
              </PlayfulCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
