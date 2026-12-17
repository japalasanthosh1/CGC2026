import { ArrowUpRight } from "lucide-react";
import { COMMUNITY_ORGANISATIONS } from "@/data/organisations";
import { BrotherhoodCallout } from "./BrotherhoodSection";

const ECOSYSTEM_DOMAINS = [
  "Enterprise engineering",
  "Applied AI systems",
  "FinTech & capital",
  "Venture builders",
  "Product & leadership",
];

export function CommunitySection() {
  return (
    <section className="orgs-section" id="community" aria-labelledby="orgs-heading">
      <div className="container">
        <div className="partners-header-row">
          <div>
            <h2 id="orgs-heading" className="section-heading">Organisations in our community</h2>
            <p className="section-sub">
              Software engineers, founders, investors, and industry leaders across technology companies and high-growth startups.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
            <a
              href="https://chat.whatsapp.com/DRmH1cwsyE5GbYtKG1bvWS"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn-blue pill-btn-sm"
            >
              <span>Join WhatsApp Community</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/company/commongroundcommunity/"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn-outline pill-btn-sm"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className="community-org-grid">
          {COMMUNITY_ORGANISATIONS.map(({ id, name, context, accentHex }) => (
            <li className="org-tile" key={id}>
              <span className="org-dot" style={{ background: accentHex }} aria-hidden="true" />
              <div>
                <div className="org-name">{name}</div>
                <div className="org-context">{context}</div>
              </div>
            </li>
          ))}
        </ul>
        <ul className="community-disciplines" aria-label="Disciplines represented">
          {ECOSYSTEM_DOMAINS.map((domain) => <li className="mono-tag" key={domain}>{domain}</li>)}
        </ul>
        <p className="orgs-clarification">
          These are participant affiliations. Official conference partners are listed separately.
        </p>

        <BrotherhoodCallout />
      </div>
    </section>
  );
}
