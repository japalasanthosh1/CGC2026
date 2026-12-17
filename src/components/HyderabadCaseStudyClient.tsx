"use client";

import { useState } from "react";
import { getPhotoById, type ArchivePhoto } from "@/data/archive";
import { LightboxModal } from "./LightboxModal";

const FEATURED_SET: ArchivePhoto[] = [
  getPhotoById("hyderabad-2026-auditorium-full"), // 0
  getPhotoById("hyderabad-2026-keynote-session"), // 1
  getPhotoById("hyderabad-2026-cohosts-speaking"), // 2
  getPhotoById("hyderabad-2026-team-stage-intro"), // 3
  getPhotoById("hyderabad-2026-industry-panel"), // 4
  getPhotoById("hyderabad-2026-moderated-panel"), // 5
  getPhotoById("hyderabad-2026-audience-qa"), // 6
  getPhotoById("hyderabad-2026-speaker-engagement"), // 7
  getPhotoById("hyderabad-2026-podium-hosts"), // 8
];

export function HyderabadCaseStudyClient() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openIdx = (idx: number) => setLightboxIdx(idx);

  return (
    <section className="band-section" style={{ background: "var(--cg-canvas)" }}>
      <div className="container case-chapters-grid">
        {/* Chapter 01 — Keynotes & Stage Hosting */}
        <article className="case-chapter">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.5rem" }}>
              Chapter 01
            </span>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)", margin: "0 0 0.75rem", letterSpacing: "-0.025em" }}>
              Stage &amp; Keynotes
            </h2>
            <p style={{ margin: "0 0 1rem", color: "var(--cg-ink-soft)" }}>
              Hosted on stage by Founder{" "}
              <a
                href="https://www.linkedin.com/in/santhoshjapala/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 700, color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Santhosh Japala
              </a>{" "}
              (Apprentice, DRDO · Common Ground) alongside Co-founder{" "}
              <a
                href="https://www.linkedin.com/in/guna-abhiram-bondada/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 700, color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Guna Abhiram Bondada
              </a>{" "}
              (Senior AI Engineer at Teradata, former Microsoft professional), opening into engineering talks on applied AI and software practice.
            </p>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            <button
              type="button"
              className="case-photo-btn"
              onClick={() => openIdx(7)}
              aria-label="Inspect speaker and audience exchange photograph full screen"
            >
              <img
                src={FEATURED_SET[7].src1440}
                alt={FEATURED_SET[7].alt}
                width={FEATURED_SET[7].width}
                height={FEATURED_SET[7].height}
              />
              <div className="case-photo-caption">{FEATURED_SET[7].caption}</div>
            </button>

            <div className="case-photo-pair">
              {[2, 3].map((idx) => (
                <button
                  key={FEATURED_SET[idx].id}
                  type="button"
                  className="case-photo-btn is-portrait-slot"
                  onClick={() => openIdx(idx)}
                  aria-label={`Inspect ${FEATURED_SET[idx].caption} full screen`}
                >
                  <img
                    src={FEATURED_SET[idx].src960}
                    alt={FEATURED_SET[idx].alt}
                    width={FEATURED_SET[idx].width}
                    height={FEATURED_SET[idx].height}
                    loading="lazy"
                  />
                  <div className="case-photo-caption">{FEATURED_SET[idx].caption}</div>
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* Chapter 02 — Industry Panel */}
        <article className="case-chapter">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.5rem" }}>
              Chapter 02
            </span>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)", margin: "0 0 0.75rem", letterSpacing: "-0.025em" }}>
              Five-Speaker Panel
            </h2>
            <p style={{ margin: 0, color: "var(--cg-ink-soft)" }}>
              Five speakers took questions on enterprise systems, applied AI workflows, and startup engineering, moderated from the auditorium floor.
            </p>
          </div>

          <div className="case-photo-pair">
            {[4, 5].map((idx) => (
              <button
                key={FEATURED_SET[idx].id}
                type="button"
                className="case-photo-btn"
                onClick={() => openIdx(idx)}
                aria-label={`Inspect ${FEATURED_SET[idx].caption} full screen`}
              >
                <img
                  src={FEATURED_SET[idx].src960}
                  alt={FEATURED_SET[idx].alt}
                  width={FEATURED_SET[idx].width}
                  height={FEATURED_SET[idx].height}
                  style={{ aspectRatio: "3 / 2", objectFit: "cover" }}
                  loading="lazy"
                />
                <div className="case-photo-caption">{FEATURED_SET[idx].caption}</div>
              </button>
            ))}
          </div>
        </article>

        {/* Chapter 03 — Floor Q&A & Room Dialogue */}
        <article className="case-chapter">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-blue)", display: "block", marginBottom: "0.5rem" }}>
              Chapter 03
            </span>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)", margin: "0 0 0.75rem", letterSpacing: "-0.025em" }}>
              Floor Q&amp;A &amp; Networking
            </h2>
            <p style={{ margin: 0, color: "var(--cg-ink-soft)" }}>
              Handheld microphones passed directly through the ~250-person auditorium, continuing into direct conversations across the room.
            </p>
          </div>

          <div className="case-photo-pair">
            {[6, 7].map((idx) => (
              <button
                key={FEATURED_SET[idx].id}
                type="button"
                className="case-photo-btn"
                onClick={() => openIdx(idx)}
                aria-label={`Inspect ${FEATURED_SET[idx].caption} full screen`}
              >
                <img
                  src={FEATURED_SET[idx].src960}
                  alt={FEATURED_SET[idx].alt}
                  width={FEATURED_SET[idx].width}
                  height={FEATURED_SET[idx].height}
                  style={{ aspectRatio: "3 / 2", objectFit: "cover" }}
                  loading="lazy"
                />
                <div className="case-photo-caption">{FEATURED_SET[idx].caption}</div>
              </button>
            ))}
          </div>
        </article>

        {/* Chapter 04 — Podium Hosting & Full Room */}
        <article className="case-chapter">
          <div>
            <span className="mono-tag" style={{ color: "var(--cg-green)", display: "block", marginBottom: "0.5rem" }}>
              Chapter 04
            </span>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.15rem)", margin: "0 0 0.75rem", letterSpacing: "-0.025em" }}>
              Podium &amp; Full-Day Hosting
            </h2>
            <p style={{ margin: 0, color: "var(--cg-ink-soft)" }}>
              Delivered at Microsoft IDC Hyderabad with Venue Partner Microsoft and Title Sponsor Vested Finance across keynotes, panels, and Q&amp;A sessions.
            </p>
          </div>

          <div className="case-photo-pair">
            {[8, 0].map((idx) => (
              <button
                key={FEATURED_SET[idx].id}
                type="button"
                className="case-photo-btn"
                onClick={() => openIdx(idx)}
                aria-label={`Inspect ${FEATURED_SET[idx].caption} full screen`}
              >
                <img
                  src={FEATURED_SET[idx].src960}
                  alt={FEATURED_SET[idx].alt}
                  width={FEATURED_SET[idx].width}
                  height={FEATURED_SET[idx].height}
                  style={{ aspectRatio: "3 / 2", objectFit: "cover" }}
                  loading="lazy"
                />
                <div className="case-photo-caption">{FEATURED_SET[idx].caption}</div>
              </button>
            ))}
          </div>
        </article>
      </div>

      <LightboxModal
        photos={FEATURED_SET}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onStep={(d) =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + d + FEATURED_SET.length) % FEATURED_SET.length
          )
        }
      />
    </section>
  );
}
