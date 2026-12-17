import { ActionLink } from "@/components/ActionLink";

export default function NotFound() {
  return (
    <section style={{ padding: "9rem 0 6rem", minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
          404 · Not Found
        </span>
        <h1 className="hero-headline" style={{ maxWidth: "14ch" }}>
          Page not <span className="brand-accent-text">found.</span>
        </h1>
        <p className="hero-subcopy">
          This page could not be found. Return home or view Hyderabad 2026.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
          <ActionLink href="/" variant="ink" size="lg">
            Return Home
          </ActionLink>
          <ActionLink href="/conferences/hyderabad-2026" variant="outline" size="lg">
            Hyderabad 2026
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
