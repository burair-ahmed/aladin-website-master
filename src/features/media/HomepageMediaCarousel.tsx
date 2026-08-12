"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/data/media-items";
import { MediaPlayback, mediaModalStateEvent } from "./MediaPlayback";
import styles from "./media.module.css";

const LOOP_DURATION_MS = 42_000;
const RESUME_DELAY_MS = 1_200;
const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

function platformLabel(item: MediaItem) {
  return item.sourcePlatform === "Local Media" ? "Local / Client Video" : item.sourcePlatform;
}

function CarouselCard({ item, clone = false }: { item: MediaItem; clone?: boolean }) {
  const place = [item.branch, item.city, item.country].filter(Boolean).join(" · ");

  return (
    <article
      className={`${styles.carouselCard} ${item.featured ? styles.carouselFeatured : ""}`}
      data-media-carousel-card={clone ? undefined : true}
      data-media-carousel-clone={clone ? true : undefined}
      data-media-source={clone ? undefined : item.sourcePlatform}
      aria-hidden={clone || undefined}
    >
      {clone ? (
        <div className={`${styles.mediaFrame} ${styles.portrait}`} data-poster-format={item.playbackAspectRatio}>
          {item.approvedThumbnail ? (
            <Image
              src={item.approvedThumbnail}
              alt=""
              fill
              sizes="26vw"
              style={{ objectPosition: item.posterFocalPosition }}
            />
          ) : <div className={styles.posterFallback} />}
          <span className={styles.cloneWatch} aria-hidden="true">Watch</span>
        </div>
      ) : (
        <MediaPlayback
          item={item}
          featured={item.featured}
          mutedPreview={item.featured}
          posterSizes="(max-width: 640px) 84vw, (max-width: 900px) 48vw, (max-width: 1199px) 35vw, 27vw"
        />
      )}
      <div className={styles.carouselCardBody}>
        <div className={styles.carouselMeta}>
          <span>{item.category}</span>
          <span className={styles.platformBadge}><span aria-hidden="true">▶</span>{platformLabel(item)}</span>
        </div>
        <h3>{clone ? item.title : <Link href={`/media/${item.id}`}>{item.title}</Link>}</h3>
        {(place || item.eventDate) && (
          <div className={styles.carouselContext}>
            {place && <span>{place}</span>}
            {item.eventDate && <time dateTime={item.eventDate}>{dateFormatter.format(new Date(item.eventDate))}</time>}
          </div>
        )}
      </div>
    </article>
  );
}

export function HomepageMediaCarousel({ items }: { items: readonly MediaItem[] }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);
  const previousTimeRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  const paused = hovered || focused || interacting || playing || hidden || !inViewport || reducedMotion;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!carouselRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInViewport(Boolean(entry?.isIntersecting)), { rootMargin: "15% 0px", threshold: 0.08 });
    observer.observe(carouselRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setHidden(document.hidden);
    const updatePlayback = (event: Event) => setPlaying(Boolean((event as CustomEvent<boolean>).detail));
    document.addEventListener("visibilitychange", updateVisibility);
    window.addEventListener(mediaModalStateEvent, updatePlayback);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      window.removeEventListener(mediaModalStateEvent, updatePlayback);
    };
  }, []);

  useEffect(() => () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
  }, []);

  const loopDistance = useCallback(() => sequenceRef.current?.offsetWidth ?? 0, []);

  const updateProgress = useCallback(() => {
    const track = trackRef.current;
    const progressNode = progressRef.current;
    if (!track || !progressNode) return;
    const distance = loopDistance();
    const maximum = window.matchMedia("(max-width: 768px)").matches
      ? Math.max(1, track.scrollWidth - track.clientWidth)
      : Math.max(1, distance);
    const value = Math.min(1, track.scrollLeft / maximum);
    progressNode.style.transform = `scaleX(${Math.max(0.04, value)})`;
    progressNode.parentElement?.setAttribute("aria-valuenow", String(Math.round(value * 100)));
  }, [loopDistance]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const move = (time: number) => {
      if (previousTimeRef.current === null) previousTimeRef.current = time;
      const elapsed = Math.min(50, time - previousTimeRef.current);
      previousTimeRef.current = time;

      const automatic = window.matchMedia("(min-width: 769px)").matches;
      const distance = loopDistance();
      if (!paused && automatic && distance > 1) {
        const pixelsPerMs = distance / LOOP_DURATION_MS;
        track.scrollLeft += elapsed * pixelsPerMs;
        if (track.scrollLeft >= distance) track.scrollLeft -= distance;
        updateProgress();
      }
      frameRef.current = window.requestAnimationFrame(move);
    };

    frameRef.current = window.requestAnimationFrame(move);
    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      previousTimeRef.current = null;
    };
  }, [loopDistance, paused, updateProgress]);

  const resumeGently = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setInteracting(false), RESUME_DELAY_MS);
  };

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    setInteracting(true);
    const card = sequenceRef.current?.querySelector<HTMLElement>("[data-media-carousel-card]");
    const distance = card ? card.offsetWidth + 16 : track.clientWidth * 0.75;
    const loop = loopDistance();
    const mobileMaximum = track.scrollWidth - track.clientWidth;
    let next = track.scrollLeft + distance * direction;
    if (window.matchMedia("(max-width: 768px)").matches) next = next > mobileMaximum ? 0 : Math.max(0, next);
    else if (loop > 0) next = ((next % loop) + loop) % loop;
    track.scrollTo({ left: next, behavior: reducedMotion ? "auto" : "smooth" });
    resumeGently();
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    setInteracting(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    if (event.pointerType === "touch" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = { active: true, startX: event.clientX, startScroll: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    trackRef.current.scrollLeft = dragRef.current.startScroll - (event.clientX - dragRef.current.startX);
  };

  const stopDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      if (trackRef.current?.hasPointerCapture(event.pointerId)) trackRef.current.releasePointerCapture(event.pointerId);
    }
    resumeGently();
  };

  return (
    <div
      ref={carouselRef}
      className={styles.carousel}
      data-media-carousel
      data-autoplay-paused={paused ? "true" : "false"}
      data-loop-duration={LOOP_DURATION_MS}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        ref={trackRef}
        className={`${styles.carouselTrack} ${interacting ? styles.carouselDragging : ""}`}
        onScroll={updateProgress}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        aria-label="ALADIN’S media highlights"
      >
        <div className={styles.carouselBelt}>
          <div ref={sequenceRef} className={styles.carouselSequence}>
            {items.map((item) => <CarouselCard item={item} key={item.id} />)}
          </div>
          <div className={`${styles.carouselSequence} ${styles.carouselCloneSequence}`} aria-hidden="true">
            {items.map((item) => <CarouselCard item={item} clone key={`clone-${item.id}`} />)}
          </div>
        </div>
      </div>

      <div className={styles.carouselControls}>
        <div className={styles.carouselArrows} aria-label="Media carousel controls">
          <button type="button" onClick={() => scrollByCard(-1)} aria-label="Previous media moments">←</button>
          <button type="button" onClick={() => scrollByCard(1)} aria-label="Next media moments">→</button>
        </div>
        <div className={styles.carouselProgress} aria-label="Carousel progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
          <span ref={progressRef} />
        </div>
        <Link className={styles.carouselArchiveLink} href="/media">View All Media & Moments</Link>
      </div>
    </div>
  );
}
