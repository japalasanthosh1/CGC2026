import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BROTHERHOOD_COMMUNITY } from "@/data/organisations";

const footerGroups = [
  {
    title: "Common Ground",
    links: [
      { label: "About us", href: "/about" },
      { label: "Community", href: "/community" },
      { label: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    title: "Events & programmes",
    links: [
      { label: "Hyderabad 2026", href: "/conferences/hyderabad-2026" },
      { label: "Vision 2027", href: "/initiatives/vision-2027" },
      { label: "First Wave 2027", href: "/initiatives/first-wave-2027" },
      { label: "Photo archive", href: "/gallery" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link href="/" className="brand-lockup" aria-label="Common Ground home">
              <img src="/assets/common-ground-logo.webp" alt="" className="brand-logo" width={38} height={27} />
              <span className="brand-wordmark">Common Ground</span>
            </Link>
            <p>
              An innovation forum &amp; ecosystem incubating startups, connecting builders with investors, and convening industry professionals.
            </p>
          </div>

          {footerGroups.map(({ title, links }) => (
            <nav className="footer-links" key={title} aria-label={title === "Common Ground" ? "About Common Ground" : title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer-contact">
            <h2>Connect &amp; join</h2>
            <a href="https://chat.whatsapp.com/DRmH1cwsyE5GbYtKG1bvWS" target="_blank" rel="noopener noreferrer">
              Join WhatsApp community <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/company/commongroundcommunity/" target="_blank" rel="noopener noreferrer">
              Common Ground LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="https://lnkd.in/p/dzEkcgUs" target="_blank" rel="noopener noreferrer">
              Hyderabad 2026 post <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href="mailto:commonground2026team@gmail.com">commonground2026team@gmail.com</a>
            <Link href="/contact">Contact form</Link>
          </div>
        </div>
        <div className="footer-brotherhood">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.55rem 0.9rem" }}>
            <span className="mono-tag" style={{ color: "var(--cg-green)" }}>{BROTHERHOOD_COMMUNITY.label}</span>
            <strong style={{ fontSize: "0.9rem", color: "var(--cg-ink)" }}>{BROTHERHOOD_COMMUNITY.name}</strong>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
            <a href={BROTHERHOOD_COMMUNITY.websiteUrl} target="_blank" rel="noopener noreferrer">
              {BROTHERHOOD_COMMUNITY.websiteLabel} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={BROTHERHOOD_COMMUNITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="footer-copyright"
          style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem 1.5rem" }}
        >
          <span>© 2026 Common Ground</span>
          <span>
            Prepared by{" "}
            <a
              href="https://www.linkedin.com/in/santhoshjapala/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              Santhosh Japala
            </a>
            {" · "}
            Co-founder{" "}
            <a
              href="https://www.linkedin.com/in/guna-abhiram-bondada/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              Guna Abhiram Bondada
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
