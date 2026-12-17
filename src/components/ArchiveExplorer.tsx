"use client";

import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { ARCHIVE_CATEGORIES, ARCHIVE_PHOTOS, type ArchiveCategory } from "@/data/archive";
import { LightboxModal } from "./LightboxModal";

export function ArchiveExplorer() {
  const [category, setCategory] = useState<"All" | ArchiveCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photos = category === "All"
    ? ARCHIVE_PHOTOS
    : ARCHIVE_PHOTOS.filter((photo) => photo.category === category);

  return (
    <>
      <div className="archive-toolbar">
        <div className="archive-filters" role="group" aria-label="Filter by photograph category">
          {(["All", ...ARCHIVE_CATEGORIES] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p role="status">{photos.length} {photos.length === 1 ? "photograph" : "photographs"}</p>
      </div>

      <div className="archive-grid">
        {photos.map((photo, index) => {
          const isPortrait = photo.height > photo.width;
          return (
            <button
              key={photo.id}
              type="button"
              className="archive-photo"
              aria-label={`Open full-screen view of ${photo.caption}`}
              onClick={() => setLightboxIndex(index)}
            >
              <span className={`archive-photo-media${isPortrait ? " is-portrait" : ""}`}>
                <img
                  src={photo.src960}
                  srcSet={`${photo.src480} 480w, ${photo.src960} 960w, ${photo.src1440} 1440w`}
                  sizes="(max-width: 580px) calc(100vw - 32px), (max-width: 860px) 47vw, 400px"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                />
              </span>
              <span className="archive-photo-footer">
                <span>
                  <span className="archive-photo-cat">{photo.category}</span>
                  <span className="archive-photo-title">{photo.caption}</span>
                </span>
                <span className="archive-photo-zoom" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <LightboxModal
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onStep={(delta) => setLightboxIndex((index) =>
          index === null ? null : (index + delta + photos.length) % photos.length
        )}
      />
    </>
  );
}
