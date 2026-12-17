"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ArchivePhoto } from "@/data/archive";

interface LightboxModalProps {
  photos: ArchivePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function LightboxModal({ photos, activeIndex, onClose, onStep }: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef(0);
  const photo = activeIndex === null ? undefined : photos[activeIndex];
  const isOpen = Boolean(photo);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-backdrop"
      aria-label="Conference photograph viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onStep(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {photo && activeIndex !== null && (
        <>
          <div className="lightbox-toolbar">
            <span className="mono-tag" aria-live="polite">
              {activeIndex + 1} / {photos.length}
            </span>
            <div className="lightbox-actions">
              <button type="button" autoFocus className="lightbox-circle" aria-label="Close photograph viewer" onClick={onClose}>
                <X size={20} aria-hidden="true" />
              </button>
              <button type="button" className="lightbox-circle" aria-label="Previous photograph" onClick={() => onStep(-1)} disabled={photos.length < 2}>
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" className="lightbox-circle" aria-label="Next photograph" onClick={() => onStep(1)} disabled={photos.length < 2}>
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          </div>

          <figure
            className="lightbox-stage"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
            onTouchStart={(event) => {
              touchStartX.current = event.changedTouches[0]?.clientX ?? 0;
            }}
            onTouchEnd={(event) => {
              const deltaX = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (Math.abs(deltaX) > 45) onStep(deltaX > 0 ? -1 : 1);
            }}
          >
            <img src={photo.src1440} alt={photo.alt} className="lightbox-img" />
          </figure>

          <div className="lightbox-caption">
            <span className="mono-tag">{photo.category} · {photo.conference}</span>
            <p>{photo.caption}</p>
          </div>
        </>
      )}
    </dialog>
  );
}
