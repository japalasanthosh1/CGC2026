import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";

export const metadata: Metadata = {
  title: "First Wave 2027",
  description:
    "Common Ground’s dedicated initiative partnering directly with students on AI product engineering.",
};

export default function FirstWave2027Page() {
  return (
    <>
      <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 4rem" }}>
        <div className="container subpage-editorial-hero">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.75rem" }}>
              Student Initiative · 2027
            </span>
            <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
              First Wave <span className="brand-accent-green">2027.</span>
            </h1>
            <p className="hero-subcopy" style={{ maxWidth: "60ch" }}>
              First Wave is Common Ground’s initiative dedicated to partnering directly with students—guided by practising software and AI engineers.
            </p>

            <ActionLink href="/contact?interest=Student+initiatives+(First+Wave)" variant="blue" size="lg">
              Partner With First Wave
            </ActionLink>
          </div>
          <div className="subpage-editorial-plate">
            <img
              src="/assets/editorial/first-wave-studio.jpg"
              alt="Mentors and student engineers working across studio blueprints toward product milestones."
              width={1344}
              height={756}
            />
          </div>
        </div>
      </section>

      <section className="band-section" style={{ background: "var(--cg-surface)", borderBlock: "1px solid var(--cg-border)" }}>
        <div className="container">
          <h2 className="section-heading" style={{ marginBottom: "2rem" }}>
            Student tracks &amp; outcomes
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "1.5rem",
            }}
          >
            <article style={{ padding: "2rem", borderRadius: "24px", background: "var(--cg-canvas)", border: "1px solid var(--cg-border)" }}>
              <span className="mono-tag" style={{ color: "var(--cg-blue)" }}>Track 01</span>
              <h3 style={{ fontSize: "1.45rem", margin: "0.5rem 0 0.75rem" }}>AI Product Engineering</h3>
              <p style={{ color: "var(--cg-ink-soft)", fontSize: "0.94rem" }}>
                Practical engineering sprints taking students from software workflows and system architecture to shipped AI products.
              </p>
              <ul style={{ paddingLeft: "1.1rem", color: "var(--cg-ink-soft)", fontSize: "0.92rem", display: "grid", gap: "0.45rem" }}>
                <li>Hands-on software engineering workflows</li>
                <li>Applied AI development &amp; integration</li>
                <li>Practitioner code and architecture reviews</li>
                <li>End-to-end product prototyping</li>
              </ul>
            </article>

            <article style={{ padding: "2rem", borderRadius: "24px", background: "var(--cg-canvas)", border: "1px solid var(--cg-border)" }}>
              <span className="mono-tag" style={{ color: "var(--cg-green)" }}>Track 02</span>
              <h3 style={{ fontSize: "1.45rem", margin: "0.5rem 0 0.75rem" }}>Challenge &amp; Readiness</h3>
              <p style={{ color: "var(--cg-ink-soft)", fontSize: "0.94rem" }}>
                Direct mentoring from industry engineers culminating in an AI Innovation Challenge, technical interview prep, and certification.
              </p>
              <ul style={{ paddingLeft: "1.1rem", color: "var(--cg-ink-soft)", fontSize: "0.92rem", display: "grid", gap: "0.45rem" }}>
                <li>Industry engineer mentorship &amp; Q&amp;A</li>
                <li>Career and recruitment readiness</li>
                <li>AI Innovation Challenge showcase</li>
                <li>Evaluated programme certification</li>
              </ul>
            </article>
          </div>

          <p style={{ marginTop: "2rem", fontSize: "0.9rem", color: "var(--cg-ink-muted)" }}>
            Cohort structure and scheduling are set directly with participating student groups and partners.
          </p>
        </div>
      </section>
    </>
  );
}
