"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getPhotoById, type ArchivePhoto } from "@/data/archive";
import { LightboxModal } from "./LightboxModal";

interface ExhibitionChapter {
  id: string;
  num: string;
  title: string;
  line: string;
  photo: ArchivePhoto;
}

const HERO_CHAPTERS = [
  {
    id: "room",
    num: "01",
    title: "Main Hall",
    line: "Around 250 engineers, founders, and enterprise leaders in the room.",
    photo: getPhotoById("hyderabad-2026-auditorium-full"),
  },
  {
    id: "speaker-dialogue",
    num: "02",
    title: "Speaker Dialogue",
    line: "Practical engineering talks sparking direct conversation in the aisle.",
    photo: getPhotoById("hyderabad-2026-speaker-engagement"),
  },
  {
    id: "panel",
    num: "03",
    title: "Industry Panel",
    line: "Five speakers on stage discussing enterprise architecture and growth.",
    photo: getPhotoById("hyderabad-2026-industry-panel"),
  },
  {
    id: "qa",
    num: "04",
    title: "Open-Floor Q&A",
    line: "Live microphone questions directly between attendees and speakers.",
    photo: getPhotoById("hyderabad-2026-audience-qa"),
  },
  {
    id: "hosting",
    num: "05",
    title: "Stage & Hosting",
    line: "Speakers and conference hosts leading sessions throughout the day.",
    photo: getPhotoById("hyderabad-2026-podium-hosts"),
  },
];

export function HyderabadShowcaseSection() {
  const [active, setActive] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const CHAPTERS = HERO_CHAPTERS;
  const current = CHAPTERS[active];
  const allShownPhotos = CHAPTERS.map((c) => c.photo);

  const openLightboxFor = (photoId: string) => {
    const idx = allShownPhotos.findIndex((p) => p.id === photoId);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  const photoFocus: Record<string, string> = {
    "hyderabad-2026-auditorium-full": "50% 44%",
    "hyderabad-2026-speaker-engagement": "50% 24%",
    "hyderabad-2026-industry-panel": "50% 26%",
    "hyderabad-2026-audience-qa": "50% 42%",
    "hyderabad-2026-podium-hosts": "50% 24%",
  };

  return (
    <section
      className="hyd-exhibition"
      id="hyderabad-2026"
      aria-labelledby="hyd-showcase-title"
    >
      <div className="container">
        <div className="hyd-exhibition-header">
          <div>
            <span className="mono-tag" style={{ color: "#93c5fd", display: "block", marginBottom: "0.75rem" }}>
              Previous Edition · Executed
            </span>
            <h2
              id="hyd-showcase-title"
              className="section-heading"
              style={{ color: "#ffffff", margin: "0 0 0.5rem" }}
            >
              Hyderabad 2026
            </h2>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", fontSize: "1.02rem", maxWidth: "46ch" }}>
              Our inaugural conference at Microsoft IDC—captured across stage talks, the five-speaker panel, and floor Q&amp;A.
            </p>
            <a
              href="https://lnkd.in/p/dzEkcgUs"
              target="_blank"
              rel="noopener noreferrer"
              className="hyd-linkedin-inline"
            >
              <span>Official LinkedIn coverage (~250 attendees)</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="hyd-ledger" aria-label="Conference details">
            <div className="hyd-ledger-cell">
              <span className="hyd-ledger-label">Date</span>
              <span className="hyd-ledger-value">25 July 2026</span>
            </div>
            <div className="hyd-ledger-cell">
              <span className="hyd-ledger-label">Venue Host</span>
              <span className="hyd-ledger-value">Microsoft IDC</span>
            </div>
            <div className="hyd-ledger-cell">
              <span className="hyd-ledger-label">Title Sponsor</span>
              <span className="hyd-ledger-value">Vested Finance</span>
            </div>
          </div>
        </div>

        <div className="hyd-stage-grid">
          {/* Primary Unobstructed Documentary Stage */}
          <figure className="hyd-stage-viewer" style={{ margin: 0 }}>
            <button
              type="button"
              className="hyd-stage-media-btn"
              aria-label={`Inspect ${current.title} photograph full screen`}
              onClick={() => openLightboxFor(current.photo.id)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.photo.src1440}
                  alt={current.photo.alt}
                  width={current.photo.width}
                  height={current.photo.height}
                  style={{ objectPosition: photoFocus[current.photo.id] ?? "50% 35%" }}
                  initial={{ opacity: 0.45, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
            </button>

            <figcaption className="hyd-stage-bar">
              <div className="hyd-stage-meta">
                <span className="hyd-stage-tag">
                  <span style={{ color: "#60a5fa", fontWeight: 700 }}>{current.num}</span>
                  <span>/ 05 · {current.title}</span>
                </span>
                <p style={{ margin: 0, fontSize: "0.94rem", color: "#ffffff", fontWeight: 500, lineHeight: 1.4 }}>
                  {current.line}
                </p>
              </div>

              <div className="hyd-stage-controls">
                <button
                  type="button"
                  className="hyd-icon-btn"
                  aria-label="Previous chapter"
                  onClick={() => setActive((prev) => (prev - 1 + CHAPTERS.length) % CHAPTERS.length)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="hyd-icon-btn"
                  aria-label="Next chapter"
                  onClick={() => setActive((prev) => (prev + 1) % CHAPTERS.length)}
                >
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="hyd-icon-btn"
                  aria-label={`Inspect ${current.title} full screen`}
                  onClick={() => openLightboxFor(current.photo.id)}
                >
                  <Maximize2 size={15} />
                </button>
              </div>
            </figcaption>
          </figure>

          {/* Right Contact-Sheet Chapter Rail */}
          <div className="hyd-filmstrip">
            <div className="hyd-film-list" role="tablist" aria-label="Hyderabad 2026 chapters">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  className={`hyd-film-item ${active === idx ? "is-active" : ""}`}
                  onClick={() => setActive(idx)}
                >
                  <span className="hyd-film-thumb">
                    <img
                      src={ch.photo.src480}
                      alt=""
                      width={84}
                      height={56}
                      loading="lazy"
                      style={{ objectPosition: photoFocus[ch.photo.id] ?? "50% 30%" }}
                    />
                  </span>
                  <span style={{ minWidth: 0 }}>
                    <strong style={{ display: "block", fontSize: "0.94rem", marginBottom: "0.15rem" }}>
                      {ch.num} · {ch.title}
                    </strong>
                    <span style={{ fontSize: "0.8rem", opacity: 0.8, display: "block", lineHeight: 1.35 }}>
                      {ch.photo.caption}
                    </span>
                  </span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    style={{ opacity: active === idx ? 1 : 0.35, color: active === idx ? "#93c5fd" : "currentColor", flexShrink: 0 }}
                  />
                </button>
              ))}
            </div>

            <div className="hyd-film-actions">
              <Link href="/conferences/hyderabad-2026" className="pill-btn pill-btn-blue pill-btn-sm">
                <span>Read Retrospective</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/gallery"
                className="pill-btn pill-btn-sm"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.18)",
                }}
              >
                <span>Photo Archive</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <LightboxModal
        photos={allShownPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onStep={(d) =>
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + d + allShownPhotos.length) % allShownPhotos.length
          )
        }
      />
    </section>
  );
}
