"use client";

import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Cpu, Layers, Mic2, Rocket, ShieldCheck, Users } from "lucide-react";

export type ConceptVisualKind = "technology" | "business" | "innovation" | "opportunities";

interface BlueprintSpec {
  eyebrow: string;
  headline: string;
  accent: "blue" | "green";
  steps: { label: string; detail: string; status: string }[];
  chips: string[];
}

const BLUEPRINTS: Record<ConceptVisualKind, BlueprintSpec> = {
  technology: {
    eyebrow: "System Architecture Track",
    headline: "Applied AI & Production Craft",
    accent: "blue",
    steps: [
      { label: "01 · Problem Framing", detail: "Model fit vs. deterministic engineering", status: "Clinic" },
      { label: "02 · Live Architecture", detail: "Evaluation pipelines & reliability guardrails", status: "Deep Dive" },
      { label: "03 · Deployed Systems", detail: "Lessons directly from production teams", status: "Shipped" },
    ],
    chips: ["Practitioner Talks", "Code & Evals", "Systems Review"],
  },
  innovation: {
    eyebrow: "Venture Support Flow",
    headline: "Startups & Builder Incubation",
    accent: "green",
    steps: [
      { label: "01 · Early Prototype", detail: "Hands-on technical scoping & build critique", status: "Incubate" },
      { label: "02 · Product Refinement", detail: "Mentor sprints with senior software engineers", status: "Iterate" },
      { label: "03 · Market Readiness", detail: "Early enterprise design-partner validation", status: "Launch" },
    ],
    chips: ["Founder Cohorts", "Architecture Reviews", "GTM Feedback"],
  },
  business: {
    eyebrow: "Convening Format",
    headline: "High-Trust Industry Forums",
    accent: "blue",
    steps: [
      { label: "01 · Technical Keynotes", detail: "Practitioners unpacking real engineering trade-offs", status: "Stage" },
      { label: "02 · Five-Speaker Panels", detail: "Founders, operators, and investors in live debate", status: "Dialogue" },
      { label: "03 · Open-Floor Q&A", detail: "Direct room exchanges with zero sponsor filler", status: "Room" },
    ],
    chips: ["~250 Peer Rooms", "Zero Sales Pitches", "Executive Access"],
  },
  opportunities: {
    eyebrow: "Capital & Ecosystem Access",
    headline: "Investor & Enterprise Connect",
    accent: "green",
    steps: [
      { label: "01 · Vetted Builders", detail: "Technical founders with working product milestones", status: "Curated" },
      { label: "02 · Direct Deal Rooms", detail: "Candid conversations with angels & early funds", status: "Capital" },
      { label: "03 · Enterprise Pilots", detail: "Connecting startups to 15+ technology organisations", status: "Scale" },
    ],
    chips: ["Angel Operators", "Venture Funds", "Enterprise Pilots"],
  },
};

function BlueprintIcon({ kind }: { kind: ConceptVisualKind }) {
  if (kind === "technology") return <Cpu size={18} aria-hidden="true" />;
  if (kind === "innovation") return <Rocket size={18} aria-hidden="true" />;
  if (kind === "business") return <Mic2 size={18} aria-hidden="true" />;
  return <Users size={18} aria-hidden="true" />;
}

export function EditorialVisual({ kind }: { kind: ConceptVisualKind }) {
  const spec = BLUEPRINTS[kind];
  const colorVar = spec.accent === "blue" ? "var(--cg-blue)" : "var(--cg-green)";
  const softBg = spec.accent === "blue" ? "var(--cg-blue-soft)" : "var(--cg-green-soft)";

  return (
    <div className="blueprint-stage" role="presentation">
      <div className="blueprint-grid-bg" aria-hidden="true" />
      <div className="blueprint-inner">
        <div className="blueprint-top">
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                display: "grid",
                placeItems: "center",
                background: softBg,
                color: colorVar,
                flexShrink: 0,
              }}
            >
              <BlueprintIcon kind={kind} />
            </span>
            <div>
              <span className="mono-tag" style={{ color: colorVar, display: "block" }}>
                {spec.eyebrow}
              </span>
              <strong style={{ fontSize: "1.02rem", color: "var(--cg-ink)" }}>{spec.headline}</strong>
            </div>
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              fontSize: "0.72rem",
              fontWeight: 600,
              padding: "0.28rem 0.65rem",
              borderRadius: 999,
              background: softBg,
              color: colorVar,
            }}
          >
            <Layers size={12} aria-hidden="true" />
            <span>Active Pillar</span>
          </span>
        </div>

        <div className="blueprint-steps">
          {spec.steps.map((step, i) => (
            <motion.div
              key={step.label}
              className="blueprint-step-row"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: "0.86rem", color: "var(--cg-ink)" }}>{step.label}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--cg-ink-soft)" }}>{step.detail}</div>
              </div>
              <span className="blueprint-step-badge">
                <CheckCircle2 size={12} aria-hidden="true" style={{ color: colorVar }} />
                <span>{step.status}</span>
              </span>
            </motion.div>
          ))}
        </div>

        <div className="blueprint-bottom-chips">
          {spec.chips.map((chip) => (
            <span key={chip} className="blueprint-chip">
              <ShieldCheck size={12} aria-hidden="true" style={{ color: colorVar }} />
              <span>{chip}</span>
            </span>
          ))}
          <span style={{ marginLeft: "auto", color: colorVar, display: "inline-flex", alignItems: "center" }} aria-hidden="true">
            <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
