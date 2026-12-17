import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { AffiliationStrip } from "@/components/AffiliationStrip";
import { BrotherhoodSection } from "@/components/BrotherhoodSection";
import { ClosingPartnerSection } from "@/components/ClosingPartnerSection";
import { ExperienceJourneySection } from "@/components/ExperienceJourneySection";
import { HeroSection } from "@/components/HeroSection";
import { HyderabadShowcaseSection } from "@/components/HyderabadShowcaseSection";
import { InitiativesSection } from "@/components/InitiativesSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { OfficialPartnersSection } from "@/components/OfficialPartnersSection";
import { StatementSection } from "@/components/StatementSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";

const questions = [
  {
    question: "Who is Common Ground for?",
    answer:
      "Software engineers, AI practitioners, founders, investors, and enterprise leaders. Students take part specifically through First Wave, our dedicated student initiative.",
    link: { href: "/community", label: "Explore the community" },
  },
  {
    question: "How can I get involved or join the community?",
    answer:
      "Join the Common Ground WhatsApp community or LinkedIn page, submit a venture for incubation feedback, propose a technical talk, or mentor in First Wave.",
    link: { href: "https://chat.whatsapp.com/DRmH1cwsyE5GbYtKG1bvWS", label: "Join WhatsApp community" },
  },
  {
    question: "How does First Wave 2027 partner with students?",
    answer:
      "First Wave focuses on partnering directly with student cohorts on applied AI product builds, code reviews by engineers, and the AI Innovation Challenge.",
    link: { href: "/initiatives/first-wave-2027", label: "Explore First Wave 2027" },
  },
  {
    question: "What can organisations partner on?",
    answer:
      "Organisations sponsor conferences, host corporate venues like Microsoft IDC did for Hyderabad 2026, contribute senior engineering speakers, or support First Wave.",
    link: { href: "/partnerships", label: "See ways to partner" },
  },
  {
    question: "When is Vision 2027?",
    answer:
      "Common Ground Vision 2027 is planned for Hyderabad. Confirmed dates, venue, and partners will be announced once finalised.",
    link: { href: "/initiatives/vision-2027", label: "View Vision 2027" },
  },
  {
    question: "Where can I see the Hyderabad 2026 retrospective?",
    answer:
      "Our Hyderabad 2026 case study covers keynotes, the five-speaker panel, open floor Q&A, partner recognition, and the 9-photo archive.",
    link: { href: "/conferences/hyderabad-2026", label: "Read the Hyderabad 2026 retrospective" },
  },
];

export default function HomePage() {
  return (
    <div className="cg-home">
      <HeroSection />
      <AffiliationStrip />
      <StatementSection />
      <WhatWeDoSection />
      <HyderabadShowcaseSection />
      <OfficialPartnersSection />
      <InitiativesSection />
      <ExperienceJourneySection />
      <LeadershipSection />
      <BrotherhoodSection />

      <section className="cg-questions" id="questions" aria-labelledby="questions-heading" tabIndex={-1}>
        <div className="container cg-questions-layout">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.55rem" }}>
              Questions
            </span>
            <h2 id="questions-heading">Common Ground Q&amp;A</h2>
            <p>Answers about attending, sponsoring, speaking, and partnering.</p>
            <Link href="/contact" className="cg-recap-link" style={{ marginTop: "0.85rem" }}>
              Ask the team <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="cg-question-list">
            {questions.map(({ question, answer, link }) => (
              <details className="cg-question" key={question}>
                <summary>
                  <span>{question}</span>
                  <Plus className="cg-question-plus" size={19} aria-hidden="true" />
                  <Minus className="cg-question-minus" size={19} aria-hidden="true" />
                </summary>
                <div className="cg-question-answer">
                  <p>{answer}</p>
                  {link.href.startsWith("http") ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="cg-recap-link">
                      {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={link.href} className="cg-recap-link">
                      {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingPartnerSection />
    </div>
  );
}
