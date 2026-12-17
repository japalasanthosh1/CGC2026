"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EditorialVisual, type ConceptVisualKind } from "./EditorialVisual";

const CONCEPTS: { key: ConceptVisualKind; label: string; note: string }[] = [
  {
    key: "technology",
    label: "Technology & AI",
    note: "Practitioner talks, system clinics, and real-world applied software engineering.",
  },
  {
    key: "innovation",
    label: "Startups & Incubation",
    note: "Incubating early technical builders from prototype through validation and venture readiness.",
  },
  {
    key: "business",
    label: "Industry Forums",
    note: "Curated keynote rooms and panels uniting engineers with founders and enterprise leaders.",
  },
  {
    key: "opportunities",
    label: "Investor Access",
    note: "Direct introductions connecting promising ventures with angel operators, capital, and partners.",
  },
];

export function StatementSection() {
  const [activeConcept, setActiveConcept] = useState(0);
  const current = CONCEPTS[activeConcept];

  return (
    <section className="convergence-statement-section" id="convergence" aria-labelledby="statement-heading">
      <div className="container convergence-split">
        <div>
          <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "1rem" }}>
            Convergence · Common Ground
          </span>
          <p id="statement-heading" className="statement-prose">
            We incubate innovation across{" "}
            <button
              type="button"
              className={`concept-trigger ${activeConcept === 0 ? "is-active" : ""}`}
              aria-pressed={activeConcept === 0}
              onMouseEnter={() => setActiveConcept(0)}
              onClick={() => setActiveConcept(0)}
            >
              technology
            </button>
            ,{" "}
            <button
              type="button"
              className={`concept-trigger is-green ${activeConcept === 1 ? "is-active" : ""}`}
              aria-pressed={activeConcept === 1}
              onMouseEnter={() => setActiveConcept(1)}
              onClick={() => setActiveConcept(1)}
            >
              startups &amp; ventures
            </button>{" "}
            and{" "}
            <button
              type="button"
              className={`concept-trigger ${activeConcept === 2 ? "is-active" : ""}`}
              aria-pressed={activeConcept === 2}
              onMouseEnter={() => setActiveConcept(2)}
              onClick={() => setActiveConcept(2)}
            >
              industry forums
            </button>{" "}
            to drive peer collaboration and direct{" "}
            <button
              type="button"
              className={`concept-trigger is-green ${activeConcept === 3 ? "is-active" : ""}`}
              aria-pressed={activeConcept === 3}
              onMouseEnter={() => setActiveConcept(3)}
              onClick={() => setActiveConcept(3)}
            >
              investor access
            </button>
            .
          </p>
        </div>

        <figure className="convergence-visual-card" style={{ margin: 0 }}>
          <div style={{ background: "var(--cg-surface)" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0.25, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.25, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <EditorialVisual kind={current.key} />
              </motion.div>
            </AnimatePresence>
          </div>
          <figcaption className="convergence-visual-meta">
            <div>
              <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.2rem" }}>
                {current.label}
              </span>
              <span style={{ fontSize: "0.88rem", color: "var(--cg-ink-soft)" }}>{current.note}</span>
            </div>
            <span className="mono-tag" style={{ color: "var(--cg-ink-muted)" }}>
              0{activeConcept + 1} / 04
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
