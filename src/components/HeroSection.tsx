"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface EcosystemTrack {
  id: string;
  num: string;
  tag: string;
  label: string;
  title: string;
  detail: string;
  href: string;
  cta: string;
  accent: "blue" | "green";
}

const HERO_TRACKS: EcosystemTrack[] = [
  {
    id: "conferences",
    num: "01",
    tag: "01 · Industry Forums",
    label: "Forums",
    title: "Hyderabad 2026 -> Vision 2027",
    detail: "In-person technology forums, executive panels, and practitioner dialogue hosted from Microsoft IDC onward.",
    href: "/conferences/hyderabad-2026",
    cta: "Read Retrospective",
    accent: "blue",
  },
  {
    id: "curriculum",
    num: "02",
    tag: "02 · Venture Incubation",
    label: "Incubate & AI",
    title: "Startups, Incubation & Applied AI",
    detail: "Incubating technical founders from early prototype to product validation through hands-on AI and architecture sessions.",
    href: "/initiatives/vision-2027",
    cta: "Explore Vision 2027",
    accent: "green",
  },
  {
    id: "partnerships",
    num: "03",
    tag: "03 · Investor & Peer Rooms",
    label: "Investor Connect",
    title: "Capital, Startups & Enterprises",
    detail: "Bridging emerging builders with angel operators, institutional investors, and leaders across 15+ technology organisations.",
    href: "/partnerships",
    cta: "Partner With Us",
    accent: "blue",
  },
  {
    id: "first-wave",
    num: "04",
    tag: "04 · Student Initiative",
    label: "First Wave",
    title: "Direct Student Collaborations",
    detail: "A dedicated Common Ground initiative partnering with students to build real AI software products.",
    href: "/initiatives/first-wave-2027",
    cta: "Explore First Wave",
    accent: "green",
  },
];

export function HeroSection() {
  const [active, setActive] = useState(0);
  const current = HERO_TRACKS[active];

  return (
    <section className="cg-hero-editorial" id="hero-root" aria-labelledby="hero-headline">
      <div className="cg-hero-ambient" aria-hidden="true" />

      <div className="container cg-hero-editorial-inner">
        <div className="cg-hero-split">
          {/* Left: Bold Editorial Statement & Tactile CTAs */}
          <motion.div
            className="cg-hero-left-col"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cg-hero-eyebrow-pill">
              <span className="cg-live-beacons" aria-hidden="true">
                <span className="dot-blue" />
                <span className="dot-green" />
              </span>
              <span>Hyderabad 2026 Executed · Vision 2027 Ahead</span>
            </div>

            <h1 id="hero-headline" className="cg-hero-display">
              Great ideas begin on{" "}
              <span className="cg-brand-gradient">Common Ground.</span>
            </h1>

            <p className="cg-hero-lead">
              An innovation forum &amp; ecosystem incubating startups, connecting builders with capital, and bringing engineers and industry leaders together.
            </p>

            <div className="cg-hero-cta-bar">
              <motion.a
                href="#convergence"
                className="pill-btn pill-btn-ink pill-btn-lg"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Explore Common Ground</span>
                <ArrowDown size={17} aria-hidden="true" />
              </motion.a>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link href="/partnerships" className="pill-btn pill-btn-outline pill-btn-lg">
                  <span>Partner With Us</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Single-Frame Architectural Showcase Card */}
          <motion.div
            className="cg-hero-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cg-hero-stage-tabs" role="tablist" aria-label="Explore Common Ground focus tracks">
              {HERO_TRACKS.map((track, idx) => (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  className={`cg-hero-stage-tab ${track.accent === "blue" ? "accent-blue" : "accent-green"} ${active === idx ? "is-active" : ""}`}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  {active === idx && (
                    <motion.span
                      layoutId="hero-stage-active-bg"
                      className="cg-hero-tab-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="cg-hero-tab-num">{track.num}</span>
                  <span>{track.label}</span>
                </button>
              ))}
            </div>

            <div className="cg-hero-stage-media">
              <img
                src="/assets/editorial/hero-forum.jpg"
                alt="Architectural studio model of Common Ground conference auditorium and collaborative roundtable pavilion."
                width={1248}
                height={832}
              />
            </div>

            {/* Clean Docked Bottom Caption Bar */}
            <div className="cg-hero-card-footer" role="tabpanel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="cg-hero-footer-inner"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div style={{ minWidth: 0, flex: "1 1 200px" }}>
                    <span
                      className="mono-tag"
                      style={{ color: current.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)", display: "block", marginBottom: "0.15rem" }}
                    >
                      {current.tag}
                    </span>
                    <strong style={{ display: "block", fontSize: "0.96rem", lineHeight: 1.3 }}>{current.title}</strong>
                  </div>
                  <Link href={current.href} className="pill-btn pill-btn-blue pill-btn-sm">
                    <span>{current.cta}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
