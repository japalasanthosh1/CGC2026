"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "./MotionPrimitives";

interface PillarItem {
  num: string;
  title: string;
  summary: string;
  outcomes: string[];
  highlightLabel: string;
  highlightValue: string;
  href: string;
  cta: string;
  accent: "blue" | "green";
  image: string;
  alt: string;
}

const PILLARS: PillarItem[] = [
  {
    num: "01",
    title: "Industry Forums & Executive Leadership",
    summary:
      "Full-day technology conferences and curated roundtables designed for candid dialogue across practising engineers, founders, investors, and senior leaders.",
    outcomes: ["Keynote systems & architecture talks", "Moderated five-speaker leadership panels", "Open-floor room dialogue & Q&A"],
    highlightLabel: "Proof of execution",
    highlightValue: "Hyderabad 2026 · Microsoft IDC · ~250 attendees",
    href: "/conferences/hyderabad-2026",
    cta: "Read Hyderabad 2026 Case Study",
    accent: "blue",
    image: "/assets/editorial/industry-panel.jpg",
    alt: "Executive five-chair conference panel stage and curved front seating rows.",
  },
  {
    num: "02",
    title: "Venture Incubation & Applied AI",
    summary:
      "Incubating promising technical founders from early prototype to product validation through architecture clinics, practitioner mentorship, and applied AI workshops.",
    outcomes: ["Early-stage startup & prototype incubation", "AI workflow & production reliability clinics", "Practitioner-led technical curriculum"],
    highlightLabel: "Next edition",
    highlightValue: "Common Ground Vision 2027 · Hyderabad",
    href: "/initiatives/vision-2027",
    cta: "Explore Vision 2027",
    accent: "green",
    image: "/assets/editorial/ai-engineering.jpg",
    alt: "Modular applied AI engineering architecture connecting compute blocks to evaluation workflows.",
  },
  {
    num: "03",
    title: "Investor Connect & Enterprise Pilots",
    summary:
      "Dedicated founder–investor rooms connecting emerging startups with angel operators, capital partners, and enterprise leaders for design partnerships and funding.",
    outcomes: ["Direct founder–investor deal rooms", "Enterprise pilot & design-partner matching", "Cross-company peer & sponsor collaborations"],
    highlightLabel: "Collaborate",
    highlightValue: "Capital Connect · Sponsorships · Design Pilots",
    href: "/partnerships",
    cta: "Partner With Us",
    accent: "blue",
    image: "/assets/editorial/ecosystem-bridge.jpg",
    alt: "Corporate wing and startup studio pavilion bridged across an architectural courtyard.",
  },
  {
    num: "04",
    title: "First Wave · Student Initiative",
    summary:
      "One focused Common Ground initiative partnering directly with students to build real AI software products alongside working engineers and showcase them in the AI Innovation Challenge.",
    outcomes: ["Direct engineering code reviews", "Product prototype sprints", "AI Innovation Challenge showcase"],
    highlightLabel: "Student initiative",
    highlightValue: "First Wave 2027 · Partnering with Students",
    href: "/initiatives/first-wave-2027",
    cta: "Explore First Wave 2027",
    accent: "green",
    image: "/assets/editorial/first-wave-studio.jpg",
    alt: "Mentors and students collaborating on technical blueprints across studio worktables.",
  },
];

export function WhatWeDoSection() {
  const [active, setActive] = useState(0);
  const current = PILLARS[active];

  return (
    <section
      className="band-section"
      id="what-we-do"
      style={{ background: "var(--cg-surface)", borderTop: "1px solid var(--cg-border)" }}
      aria-labelledby="what-we-do-heading"
    >
      <div className="container">
        <Reveal>
          <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.6rem" }}>
            Core Pillars
          </span>
          <h2 id="what-we-do-heading" className="section-heading">
            What Common Ground builds
          </h2>
          <p className="section-sub">
            Four connected verticals spanning industry forums, early startup incubation, investor connect, and First Wave for students.
          </p>
        </Reveal>

        <div className="pillars-split">
          <div className="pillars-index" role="tablist" aria-label="Core areas of work">
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.num}
                type="button"
                role="tab"
                aria-selected={active === idx}
                className={`pillar-row-btn ${active === idx ? "is-active" : ""}`}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
              >
                {active === idx && (
                  <motion.span
                    layoutId="pillar-active-rail"
                    className="pillar-active-rail"
                    style={{ background: pillar.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className="mono-tag"
                  style={{
                    color:
                      active === idx
                        ? pillar.accent === "blue"
                          ? "var(--cg-blue)"
                          : "var(--cg-green)"
                        : "var(--cg-ink-muted)",
                  }}
                >
                  {pillar.num}
                </span>
                <span className="pillar-row-title">{pillar.title}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="pillar-row-arrow" />
              </button>
            ))}
          </div>

          <div className="pillar-detail-stage" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="pillar-photo-wrap">
                  <img
                    src={current.image}
                    alt={current.alt}
                    width={1344}
                    height={756}
                    loading="lazy"
                  />
                </div>
                <span
                  className="mono-tag"
                  style={{
                    color: current.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)",
                    display: "block",
                    marginBottom: "0.65rem",
                  }}
                >
                  Pillar {current.num} / 04
                </span>
                <h3 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)", margin: "0 0 0.75rem", letterSpacing: "-0.025em" }}>
                  {current.title}
                </h3>
                <p style={{ margin: "0 0 1.4rem", fontSize: "1rem", color: "var(--cg-ink-soft)", lineHeight: 1.6 }}>
                  {current.summary}
                </p>

                <ul className="pillar-outcome-list">
                  {current.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="pillar-proof-box">
                  <span className="mono-tag" style={{ color: "var(--cg-ink-muted)", display: "block", marginBottom: "0.2rem" }}>
                    {current.highlightLabel}
                  </span>
                  <strong style={{ fontSize: "0.94rem", color: "var(--cg-ink)" }}>{current.highlightValue}</strong>
                </div>

                <div style={{ marginTop: "1.5rem" }}>
                  <Link
                    href={current.href}
                    className={`pill-btn ${current.accent === "blue" ? "pill-btn-blue" : "pill-btn-ink"} pill-btn-lg`}
                  >
                    <span>{current.cta}</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
