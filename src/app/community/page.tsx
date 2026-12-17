import type { Metadata } from "next";
import { CommunitySection } from "@/components/CommunitySection";
import { ClosingPartnerSection } from "@/components/ClosingPartnerSection";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Organisations represented within Common Ground’s community of professionals, speakers and participants.",
};

export default function CommunityPage() {
  return (
    <>
      <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 3.5rem" }}>
        <div className="container">
          <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
            Community Representation
          </span>
          <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
            Different organisations. <span className="brand-accent-green">Shared possibilities.</span>
          </h1>
          <p className="hero-subcopy" style={{ maxWidth: "56ch", marginBottom: 0 }}>
            Software engineers, AI practitioners, founders, investors, and enterprise leaders across technology companies and startups.
          </p>
        </div>
      </section>

      <CommunitySection />
      <ClosingPartnerSection />
    </>
  );
}
