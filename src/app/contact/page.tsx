import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Common Ground regarding partnerships, sponsorships, speakers, First Wave student collaborations, and conferences.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const params = await searchParams;

  return (
    <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 5rem" }}>
      <div className="container">
        <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
          Contact
        </span>
        <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
          Start a <span className="brand-accent-text">conversation.</span>
        </h1>
        <p className="hero-subcopy" style={{ maxWidth: "56ch", marginBottom: "1.35rem" }}>
          Email us directly at{" "}
          <a href="mailto:commonground2026team@gmail.com" style={{ color: "var(--cg-blue)", fontWeight: 600 }}>
            commonground2026team@gmail.com
          </a>{" "}
          or fill in the form below.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2.25rem" }}>
          <a
            href="https://chat.whatsapp.com/DRmH1cwsyE5GbYtKG1bvWS"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-blue pill-btn-sm"
          >
            Join WhatsApp Community ↗
          </a>
          <a
            href="https://www.linkedin.com/company/commongroundcommunity/"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-outline pill-btn-sm"
          >
            Common Ground LinkedIn ↗
          </a>
        </div>

        <div style={{ maxWidth: "780px" }}>
          <EnquiryForm defaultInterest={params.interest || "Corporate sponsorships"} />
        </div>
      </div>
    </section>
  );
}
