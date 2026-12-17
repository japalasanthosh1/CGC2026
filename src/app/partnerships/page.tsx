import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Common Ground across corporate sponsorships, technology collaboration, First Wave student initiatives, and industry engagement.",
};

const AREAS = [
  { title: "Corporate sponsorships", desc: "Title sponsorships, event branding, and direct access in the room." },
  { title: "Technology collaboration", desc: "Venue hosting, technical workshops, and AI engineering sessions." },
  { title: "First Wave · Student initiative", desc: "Supporting student cohorts on applied AI product builds." },
  { title: "International collaboration", desc: "Cross-border delegations, chambers, and upcoming 2027 editions." },
  { title: "Startup & investor rooms", desc: "Founders, operators, and investors meeting around active builds." },
  { title: "Speaker & panel sessions", desc: "Keynotes, moderated industry panels, and practitioner roundtables." },
];

export default function PartnershipsPage() {
  return (
    <section style={{ padding: "clamp(6.75rem, 9vw, 8.25rem) 0 5rem" }}>
      <div className="container">
        <div className="subpage-editorial-hero" style={{ marginBottom: "2.75rem" }}>
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.75rem" }}>
              Partnerships
            </span>
            <h1 className="hero-headline" style={{ maxWidth: "16ch" }}>
              Partner with <span className="brand-accent-green">Common Ground.</span>
            </h1>
            <p className="hero-subcopy" style={{ maxWidth: "58ch", marginBottom: "1.25rem" }}>
              We partner with technology companies, corporate sponsors, startups, investors, and industry leaders across conferences and initiatives.
            </p>
            <Link href="#enquiry" className="pill-btn pill-btn-blue">
              Start an enquiry <ArrowDown size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="subpage-editorial-plate">
            <img
              src="/assets/editorial/ecosystem-bridge.jpg"
              alt="Corporate wing and startup studio wing bridged across an architectural courtyard."
              width={1344}
              height={756}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "2.5rem",
            alignItems: "start",
          }}
        >
          <section className="partnership-areas" aria-labelledby="partnership-areas-title">
            <h2 id="partnership-areas-title">Ways to partner</h2>
            <ul>
              {AREAS.map((area) => (
                <li key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <div id="enquiry" tabIndex={-1}><EnquiryForm /></div>
        </div>
      </div>
    </section>
  );
}
