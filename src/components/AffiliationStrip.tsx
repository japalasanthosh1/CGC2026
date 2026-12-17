"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROFESSIONAL_AFFILIATIONS } from "@/data/organisations";

export function AffiliationStrip() {
  const strip = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!strip.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(strip.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="affiliation-strip" ref={strip} aria-labelledby="affiliations-title">
      <div className="container affiliation-layout">
        <h2 id="affiliations-title">Professional affiliations<span>Current &amp; former</span></h2>
        <div className="affiliation-window">
          <div className="affiliation-track" data-running={visible && !paused}>
            {[false, true].map((copy) => (
              <ul className="affiliation-group" aria-hidden={copy || undefined} key={String(copy)}>
                {PROFESSIONAL_AFFILIATIONS.map(({ id, name, logo, showName }) => (
                  <li key={id} className={showName ? "affiliation-with-name" : undefined}>
                    <img src={logo} alt={showName ? "" : name} className={`affiliation-mark mark-${id}`} />
                    {showName && <span>{name}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button type="button" className="affiliation-control" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Resume scrolling logos" : "Pause scrolling logos"}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
