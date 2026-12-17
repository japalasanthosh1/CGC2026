import type { Metadata } from "next";
import { ArchiveExplorer } from "@/components/ArchiveExplorer";

export const metadata: Metadata = {
  title: "Gallery & Archive",
  description:
    "Interactive conference photography archive from Common Ground — Hyderabad 2026 at Microsoft IDC.",
};

export default function GalleryPage() {
  return (
    <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 5rem" }}>
      <div className="container">
        <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.75rem" }}>
          Media &amp; Archive
        </span>
        <h1 className="hero-headline" style={{ marginBottom: "1rem" }}>
          Conference <span className="brand-accent-text">Archive.</span>
        </h1>
        <p className="hero-subcopy" style={{ marginBottom: "2.5rem" }}>
          Conference photographs from Microsoft IDC, Hyderabad on 25 July 2026. Filter by category or open any frame full screen.
        </p>

        <ArchiveExplorer />
      </div>
    </section>
  );
}
