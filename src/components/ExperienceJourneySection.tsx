"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "./MotionPrimitives";

interface JourneyLens {
  id: string;
  num: string;
  label: string;
  shortDesc: string;
  headline: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  accent: "blue" | "green";
  steps: { num: string; title: string; detail: string }[];
}

const LENSES: JourneyLens[] = [
  {
    id: "enterprise",
    num: "01",
    label: "Enterprises & Investors",
    shortDesc: "Venue hosting, title sponsorships, startup design pilots",
    headline: "Back emerging builders, host technical forums, and connect early.",
    summary:
      "Built on how Microsoft hosted Hyderabad 2026 at Microsoft IDC and Vested Finance partnered as Title Sponsor—expanding into startup pilots and investor rooms.",
    ctaLabel: "Discuss Sponsorships",
    ctaHref: "/contact?interest=Corporate+sponsorships",
    accent: "blue",
    steps: [
      {
        num: "01",
        title: "Venue Hosting & Title Presence",
        detail: "Host an edition at your corporate office or anchor main-stage presence across Common Ground Vision 2027.",
      },
      {
        num: "02",
        title: "Investor & Design-Partner Rooms",
        detail: "Meet vetted early-stage builders and incubated technical teams looking for early enterprise pilots and capital.",
      },
      {
        num: "03",
        title: "Senior Technical Stage Leaders",
        detail: "Feature Principal and Senior Engineers unpacking production architecture and applied AI systems.",
      },
    ],
  },
  {
    id: "startups",
    num: "02",
    label: "Startups & Founders",
    shortDesc: "Incubation reviews, early pilots, investor introductions",
    headline: "Incubate technical ventures around honest architecture & capital access.",
    summary:
      "Designed for builders moving from early prototype into live deployments—connecting directly with senior engineers, pilots, and early investors.",
    ctaLabel: "Submit Venture",
    ctaHref: "/contact?interest=Startup+incubation+%26+investor+connect",
    accent: "green",
    steps: [
      {
        num: "01",
        title: "Incubation & Product Critique",
        detail: "Work directly through technical scoping, AI pipeline architecture, and launch readiness reviews.",
      },
      {
        num: "02",
        title: "Curated Investor Introductions",
        detail: "Step into focused deal rooms connecting active technical teams with angels operators and early capital.",
      },
      {
        num: "03",
        title: "Enterprise Pilot Matching",
        detail: "Engage senior engineering decision-makers across our 15+ represented technology organisations.",
      },
    ],
  },
  {
    id: "builders",
    num: "03",
    label: "Engineers & Speakers",
    shortDesc: "Keynote talks, executive panels, peer roundtables",
    headline: "Step into rooms built for honest practitioner dialogue.",
    summary:
      "For software engineers, AI researchers, and technology leads trading hard-won lessons in person rather than watching surface-level webinars.",
    ctaLabel: "Propose a Talk",
    ctaHref: "/contact?interest=Industry+engagement",
    accent: "blue",
    steps: [
      {
        num: "01",
        title: "Full-Day Practitioner Forums",
        detail: "Applied engineering keynotes, moderated five-speaker executive panels, and open-floor Q&A microphones.",
      },
      {
        num: "02",
        title: "Curriculum & Speaker Exchange",
        detail: "Propose a technical talk or collaborate on applied AI curriculum with fellow senior practitioners.",
      },
      {
        num: "03",
        title: "Cross-Company Peer Network",
        detail: "Build ongoing ties with engineers and leaders across Microsoft, Google, Teradata, and high-growth startups.",
      },
    ],
  },
  {
    id: "students",
    num: "04",
    label: "First Wave · Students",
    shortDesc: "Applied AI product cohorts, code reviews, challenge",
    headline: "Our dedicated initiative for partnering directly with students.",
    summary:
      "First Wave collaborates directly with ambitious student builders—bridging academic fundamentals with practical AI software engineering.",
    ctaLabel: "Explore First Wave",
    ctaHref: "/initiatives/first-wave-2027",
    accent: "green",
    steps: [
      {
        num: "01",
        title: "Applied AI Product Builds",
        detail: "Build and ship working AI software prototypes instead of theoretical slide assignments.",
      },
      {
        num: "02",
        title: "Practitioner Code Reviews",
        detail: "Receive direct mentorship on codebase structure, trade-offs, and software judgment from engineers.",
      },
      {
        num: "03",
        title: "AI Innovation Challenge & Readiness",
        detail: "Demo finished prototypes publicly, sharpen interview readiness, and earn evaluated certification.",
      },
    ],
  },
];

export function ExperienceJourneySection() {
  const [selected, setSelected] = useState(0);
  const current = LENSES[selected];
  const accentColor = current.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)";

  return (
    <section
      className="band-section"
      id="explore-journey"
      style={{ background: "var(--cg-surface)", borderBottom: "1px solid var(--cg-border)" }}
      aria-labelledby="journey-heading"
    >
      <div className="container">
        <Reveal className="journey-header">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.6rem" }}>
              Engage By Role
            </span>
            <h2 id="journey-heading" className="section-heading">
              How collaboration works
            </h2>
          </div>

          <p className="section-sub" style={{ margin: 0 }}>
            Select how your organisation, startup team, or personal work intersects with Common Ground.
          </p>
        </Reveal>

        <div className="journey-explorer-grid">
          {/* Left High-Contrast Track Selector */}
          <div className="journey-nav-list" role="tablist" aria-label="Explore Common Ground by role">
            {LENSES.map((lens, idx) => {
              const isActive = selected === idx;
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`journey-nav-btn${isActive ? " is-active" : ""}${lens.accent === "green" ? " is-green" : ""}`}
                  onMouseEnter={() => setSelected(idx)}
                  onClick={() => setSelected(idx)}
                >
                  <span className="journey-nav-num">{lens.num}</span>
                  <span>
                    <span className="journey-nav-title">{lens.label}</span>
                    <span className="journey-nav-sub">{lens.shortDesc}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    style={{
                      opacity: isActive ? 1 : 0.3,
                      color: isActive ? (lens.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)") : "currentColor",
                      flexShrink: 0,
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Pathway Inspector */}
          <div className="journey-detail-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="journey-panel-head">
                  <span className="mono-tag" style={{ color: accentColor, display: "block", marginBottom: "0.4rem" }}>
                    Track {current.num} · {current.label}
                  </span>
                  <h3 style={{ fontSize: "clamp(1.4rem, 2.3vw, 1.95rem)", margin: "0 0 0.55rem", letterSpacing: "-0.025em" }}>
                    {current.headline}
                  </h3>
                  <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.96rem", lineHeight: 1.58 }}>
                    {current.summary}
                  </p>
                </div>

                <div className="journey-rail">
                  {current.steps.map((step) => (
                    <div className="journey-rail-item" key={step.num}>
                      <span
                        className="journey-rail-badge"
                        style={{
                          color: accentColor,
                          borderColor: current.accent === "blue" ? "rgba(7,98,248,0.28)" : "rgba(21,122,61,0.28)",
                          background: current.accent === "blue" ? "var(--cg-blue-soft)" : "var(--cg-green-soft)",
                        }}
                      >
                        {step.num}
                      </span>
                      <div>
                        <strong style={{ display: "block", fontSize: "1.02rem", color: "var(--cg-ink)", marginBottom: "0.2rem" }}>
                          {step.title}
                        </strong>
                        <p style={{ margin: 0, color: "var(--cg-ink-soft)", fontSize: "0.9rem", lineHeight: 1.5 }}>
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="journey-panel-actions">
                  <Link
                    href={current.ctaHref}
                    className={`pill-btn ${current.accent === "blue" ? "pill-btn-blue" : "pill-btn-ink"} pill-btn-lg`}
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  <a
                    href="https://chat.whatsapp.com/DRmH1cwsyE5GbYtKG1bvWS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn pill-btn-outline pill-btn-lg"
                  >
                    <span>Join WhatsApp Community</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
