"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState } from "react";
import type { MediaItem } from "@/data/media-items";
import styles from "./media.module.css";

const playbackEvent = "aladin-media-playback";
export const mediaModalStateEvent = "aladin-media-modal-state";

type MediaPlaybackProps = {
  item: MediaItem;
  featured?: boolean;
  mutedPreview?: boolean;
  posterSizes?: string;
  watchLabel?: string;
};

function platformLabel(item: MediaItem) {
  return item.sourcePlatform === "Local Media" ? "Local / Client Video" : item.sourcePlatform;
}

export function MediaPlayback({
  item,
  featured = false,
  mutedPreview = false,
  posterSizes,
  watchLabel = "Watch",
}: MediaPlaybackProps) {
  const playerId = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  const [previewActive, setPreviewActive] = useState(false);

  useEffect(() => {
    const stopOtherPlayback = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== playerId) setActive(false);
    };
    window.addEventListener(playbackEvent, stopOtherPlayback);
    return () => window.removeEventListener(playbackEvent, stopOtherPlayback);
  }, [playerId]);

  useEffect(() => {
    if (!mutedPreview || !item.approvedLocalVideo || !frameRef.current) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const previewViewport = window.matchMedia("(min-width: 901px)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reducedMotion.matches || !previewViewport.matches || connection?.saveData) return;

    const observer = new IntersectionObserver(([entry]) => {
      setPreviewActive(Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.55));
    }, { threshold: [0, 0.55, 1] });
    const stopForReducedMotion = () => {
      if (reducedMotion.matches) setPreviewActive(false);
    };

    observer.observe(frameRef.current);
    reducedMotion.addEventListener("change", stopForReducedMotion);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", stopForReducedMotion);
    };
  }, [item.approvedLocalVideo, mutedPreview]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(mediaModalStateEvent, { detail: active }));
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    const closeModal = () => setActive(false);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== "Tab" || !modalRef.current) return;

      const focusable = [...modalRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], video[controls], iframe, [tabindex]:not([tabindex="-1"])',
      )].filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const closeWhenHidden = () => {
      if (document.hidden) closeModal();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", closeWhenHidden);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", closeWhenHidden);
      window.dispatchEvent(new CustomEvent(mediaModalStateEvent, { detail: false }));
      window.requestAnimationFrame(() => trigger?.focus());
    };
  }, [active]);

  const activate = () => {
    window.dispatchEvent(new CustomEvent(playbackEvent, { detail: playerId }));
    setActive(true);
  };

  const hasPlayback = Boolean(item.approvedLocalVideo || item.approvedEmbedUrl);
  const previewStart = item.previewStartSeconds ?? 0;
  const previewEnd = item.previewEndSeconds ?? previewStart + 6;
  const modal = active ? createPortal(
    <div className={styles.modalBackdrop} role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setActive(false);
    }}>
      <section ref={modalRef} className={styles.modal} role="dialog" aria-modal="true" aria-labelledby={`${playerId}-title`} aria-describedby={`${playerId}-context`}>
        <div className={styles.modalHeader}>
          <div>
            <p className={styles.modalSource}>{platformLabel(item)} · {item.category}</p>
            <h2 id={`${playerId}-title`}>{item.title}</h2>
            <p id={`${playerId}-context`} className={styles.modalContext}>{item.caption}</p>
          </div>
          <button ref={closeButtonRef} className={styles.modalClose} type="button" onClick={() => setActive(false)}>
            Close<span className="sr-only"> video</span>
          </button>
        </div>
        <div className={`${styles.modalPlayer} ${styles[`modal${item.playbackAspectRatio}`]}`}>
          {item.approvedLocalVideo ? (
            <video
              aria-label={item.title}
              className={styles.video}
              autoPlay
              controls
              playsInline
              poster={item.approvedThumbnail ?? undefined}
              preload="metadata"
              src={item.approvedLocalVideo}
            >
              {item.approvedCaptions.map((track) => (
                <track
                  kind="captions"
                  src={track.src}
                  srcLang={track.srcLang}
                  label={track.label}
                  default={track.default}
                  key={`${track.srcLang}-${track.label}`}
                />
              ))}
              Your browser does not support embedded video.
            </video>
          ) : item.approvedEmbedUrl ? (
            <iframe
              className={styles.embed}
              src={item.approvedEmbedUrl}
              title={item.title}
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : null}
        </div>
        <a className={styles.originalLink} href={item.originalSocialUrl} target="_blank" rel="noopener noreferrer">
          View original source<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
    </div>,
    document.body,
  ) : null;

  return (
    <>
      <div
        ref={frameRef}
        className={`${styles.mediaFrame} ${styles[item.aspectRatio]}`}
        data-poster-format={item.playbackAspectRatio}
      >
        {item.approvedThumbnail ? (
          <Image
            src={item.approvedThumbnail}
            alt={item.altText}
            fill
            sizes={posterSizes ?? (featured ? "(max-width: 760px) 100vw, 58vw" : "(max-width: 760px) 100vw, 33vw")}
            style={{ objectPosition: item.posterFocalPosition }}
          />
        ) : (
          <div className={styles.posterFallback} aria-hidden="true"><span>ALADIN’S</span></div>
        )}
        {previewActive && !active && item.approvedLocalVideo && (
          <video
            aria-hidden="true"
            autoPlay
            className={styles.featuredPreview}
            data-featured-preview
            loop={false}
            muted
            onLoadedMetadata={(event) => { event.currentTarget.currentTime = previewStart; }}
            onTimeUpdate={(event) => {
              if (event.currentTarget.currentTime >= previewEnd) {
                event.currentTarget.currentTime = previewStart;
                void event.currentTarget.play();
              }
            }}
            playsInline
            poster={item.approvedThumbnail ?? undefined}
            preload="metadata"
            src={item.approvedLocalVideo}
            tabIndex={-1}
          />
        )}
        {hasPlayback && (
          <button ref={triggerRef} className={styles.playButton} type="button" onClick={activate} aria-label={`${watchLabel}: ${item.title}`}>
            <span aria-hidden="true">{watchLabel}</span>
          </button>
        )}
      </div>
      {modal}
    </>
  );
}
