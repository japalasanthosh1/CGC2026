"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "./MotionPrimitives";

const VISION_TRACKS = [
  {
    id: "engineering",
    tab: "01 · Engineering & AI",
    title: "Production AI & Software Craft",
    body: "Engineering talks and architecture reviews led by senior practitioners—zero sponsored pitch decks.",
    points: ["Evaluated AI pipelines & production reliability", "Practitioner speaker curation & system clinics"],
  },
  {
    id: "incubation",
    tab: "02 · Startups & Incubation",
    title: "Incubating Technical Builders",
    body: "Curated critique and venture preparation taking technical teams from early prototype to pilot-ready.",
    points: ["Architecture & GTM feedback from senior operators", "Design-partner pilots with technology enterprises"],
  },
  {
    id: "capital",
    tab: "03 · Panels & Capital",
    title: "Founders, Executives & Investors",
    body: "Five-speaker leadership panels and focused founder–investor rooms in Hyderabad.",
    points: ["Dates, venue & partners shared once confirmed", "Open now for title sponsorships, hosts & speakers"],
  },
];

const FIRST_WAVE_MODES = {
  build: {
    title: "Hands-On AI Product Sprints",
    detail:
      "Direct collaboration with student builders working through software engineering workflows, system design, and code reviews with working engineers.",
  },
  challenge: {
    title: "AI Innovation Challenge & Readiness",
    detail:
      "Cohorts conclude with evaluated live prototype showcases in front of industry practitioners, interview readiness, and programme certification.",
  },
};

export function InitiativesSection() {
  const [visionIdx, setVisionIdx] = useState(0);
  const [fwMode, setFwMode] = useState<"build" | "challenge">("build");
  const activeVision = VISION_TRACKS[visionIdx];
  const activeFw = FIRST_WAVE_MODES[fwMode];

  return (
    <section className="dark-initiatives-wrap" id="initiatives" aria-labelledby="initiatives-heading">
      <div className="container">
        <Reveal className="init-header-split">
          <div>
            <span className="mono-tag" style={{ color: "#93c5fd", display: "block", marginBottom: "0.65rem" }}>
              2027 Roadmap
            </span>
            <h2 id="initiatives-heading" className="section-heading" style={{ color: "#ffffff" }}>
              What Common Ground is building next
            </h2>
          </div>

          <p className="section-sub" style={{ color: "rgba(255,255,255,0.74)", margin: 0 }}>
            Expanding from our completed Hyderabad forum into flagship conferences, startup incubation, investor rooms, and First Wave for student builders.
          </p>
        </Reveal>

        <div className="init-deck-grid">
          {/* Left Flagship Feature: Common Ground Vision 2027 */}
          <article className="init-flagship-card">
            <div>
              <div className="init-flagship-top" style={{ marginBottom: "1rem" }}>
                <span className="mono-tag" style={{ color: "#93c5fd" }}>Hyderabad · Flagship Conference</span>
                <span className="init-status-dot">Open for 2027 Partners</span>
              </div>

              <h3 style={{ fontSize: "clamp(1.75rem, 3vw, 2.45rem)", margin: "0 0 0.7rem", letterSpacing: "-0.03em" }}>
                Common Ground Vision 2027
              </h3>
              <p style={{ margin: "0 0 1.35rem", color: "rgba(255,255,255,0.78)", fontSize: "1rem", lineHeight: 1.6 }}>
                Returning to Hyderabad in 2027 for senior engineers, incubated startup founders, institutional investors, and enterprise technology leaders.
              </p>

              <div className="init-track-tabs" role="tablist" aria-label="Vision 2027 focus areas">
                {VISION_TRACKS.map((track, idx) => (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={visionIdx === idx}
                    className={`init-track-tab ${visionIdx === idx ? "is-active" : ""}`}
                    onClick={() => setVisionIdx(idx)}
                  >
                    {track.tab}
                  </button>
                ))}
              </div>

              <div className="init-track-readout" role="tabpanel" style={{ marginTop: "0.85rem" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVision.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <strong style={{ display: "block", fontSize: "1.06rem", marginBottom: "0.35rem" }}>
                      {activeVision.title}
                    </strong>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(255,255,255,0.76)", lineHeight: 1.5 }}>
                      {activeVision.body}
                    </p>
                    <ul className="init-outcome-list">
                      {activeVision.points.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={14} aria-hidden="true" style={{ color: "#60a5fa", flexShrink: 0 }} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem", paddingTop: "0.5rem" }}>
              <Link href="/initiatives/vision-2027" className="pill-btn pill-btn-blue pill-btn-sm">
                <span>Explore Vision 2027</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/conferences/hyderabad-2026"
                style={{ fontSize: "0.86rem", fontWeight: 600, color: "#93c5fd", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}
              >
                <span>Compare Hyderabad 2026</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Right Complementary Stack */}
          <div className="init-secondary-col">
            {/* First Wave 2027 */}
            <article className="init-fw-card">
              <div>
                <span className="mono-tag" style={{ color: "#86efac", display: "block", marginBottom: "0.45rem" }}>
                  Student Initiative · Active
                </span>
                <h3 style={{ fontSize: "1.45rem", margin: "0 0 0.5rem", letterSpacing: "-0.025em" }}>
                  First Wave 2027
                </h3>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.55 }}>
                  Our dedicated initiative partnering directly with students to ship practical AI products with industry practitioners.
                </p>
              </div>

              <div className="init-fw-pills" role="tablist" aria-label="First Wave tracks">
                <button
                  type="button"
                  role="tab"
                  aria-selected={fwMode === "build"}
                  className={`init-fw-pill ${fwMode === "build" ? "is-active" : ""}`}
                  onClick={() => setFwMode("build")}
                >
                  Build Sprints
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={fwMode === "challenge"}
                  className={`init-fw-pill ${fwMode === "challenge" ? "is-active" : ""}`}
                  onClick={() => setFwMode("challenge")}
                >
                  Innovation Challenge
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={fwMode}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.78)", lineHeight: 1.5 }}
                >
                  <strong style={{ display: "block", color: "#ffffff", marginBottom: "0.2rem" }}>
                    {activeFw.title}
                  </strong>
                  <span>{activeFw.detail}</span>
                </motion.div>
              </AnimatePresence>

              <div>
                <Link
                  href="/initiatives/first-wave-2027"
                  className="pill-btn pill-btn-sm"
                  style={{ background: "rgba(255,255,255,0.1)", color: "#ffffff", border: "1px solid rgba(110,231,183,0.35)" }}
                >
                  <span>Explore First Wave 2027</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Incubation & Investor Connect */}
            <article className="init-incubate-card">
              <div>
                <span className="mono-tag" style={{ color: "#93c5fd", display: "block", marginBottom: "0.45rem" }}>
                  Ventures &amp; Capital
                </span>
                <h3 style={{ fontSize: "1.35rem", margin: "0 0 0.45rem", letterSpacing: "-0.02em" }}>
                  Startup Incubation &amp; Investor Connect
                </h3>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.55 }}>
                  Connecting technical founders with architectural reviews, enterprise design-partner pilots, angel operators, and early capital.
                </p>
              </div>
              <div>
                <Link href="/contact?interest=Startup+incubation+%26+investor+connect" className="pill-btn pill-btn-blue pill-btn-sm">
                  <span>Incubate or Partner</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
