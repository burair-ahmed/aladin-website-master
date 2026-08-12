"use client";

import { getImageProps } from "next/image";
import { LazyMotion, domAnimation, m, useAnimationControls, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./food-motion-media.module.css";

type SteamMode = "none" | "hero" | "hint";
type MotionMode = "hero" | "hover" | "static";

type FoodMotionMediaProps = {
  desktopSrc: string;
  mobileSrc?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  desktopPosition?: string;
  mobilePosition?: string;
  motionMode?: MotionMode;
  steam?: SteamMode;
  videoSrc?: string;
  videoType?: "video/webm" | "video/mp4";
};

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

type MediaStyle = CSSProperties & {
  "--food-position-desktop": string;
  "--food-position-mobile": string;
};

export function FoodMotionMedia({
  desktopSrc,
  mobileSrc,
  alt,
  sizes,
  priority = false,
  decorative = false,
  desktopPosition = "center",
  mobilePosition = "center",
  motionMode = "static",
  steam = "none",
  videoSrc,
  videoType = "video/webm",
}: FoodMotionMediaProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rootRef, { amount: 0.15 });
  const motionReduced = useReducedMotion();
  const controls = useAnimationControls();
  const [saveData, setSaveData] = useState(true);
  const [mediaReduced, setMediaReduced] = useState(true);

  useEffect(() => {
    const connection = (navigator as NavigatorWithConnection).connection;
    const updateSaveData = () => setSaveData(Boolean(connection?.saveData));
    updateSaveData();
    connection?.addEventListener("change", updateSaveData);
    return () => connection?.removeEventListener("change", updateSaveData);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setMediaReduced(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  const reducedMotion = Boolean(motionReduced || mediaReduced);
  const continuousMotion = motionMode === "hero" && isInView && !reducedMotion && !saveData;

  useEffect(() => {
    if (continuousMotion) {
      void controls.start({
        scale: [1, 1.06],
        x: ["0%", "-1.1%"],
        y: ["0%", "-0.9%"],
        transition: {
          duration: 10.5,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "mirror",
        },
      });
      return;
    }

    controls.stop();
    controls.set({ scale: 1, x: "0%", y: "0%" });
  }, [continuousMotion, controls]);

  const desktopImage = getImageProps({
    src: desktopSrc,
    alt: decorative ? "" : alt,
    fill: true,
    sizes,
    priority,
  }).props;
  const { alt: desktopAlt, ...desktopImageProps } = desktopImage;
  const mobileImage = mobileSrc
    ? getImageProps({
        src: mobileSrc,
        alt: decorative ? "" : alt,
        fill: true,
        sizes,
        priority,
      }).props
    : null;
  const mediaStyle: MediaStyle = {
    "--food-position-desktop": desktopPosition,
    "--food-position-mobile": mobilePosition,
  };
  const showVideo = Boolean(videoSrc && !reducedMotion && !saveData);
  const showSteam = steam !== "none" && isInView && !reducedMotion && !saveData;
  const hoverMotion =
    motionMode === "hover" && !reducedMotion && !saveData
      ? { scale: 1.035, x: "0.45%", y: "-0.35%" }
      : undefined;

  return (
    <LazyMotion features={domAnimation}>
      <div
        ref={rootRef}
        className={`${styles.root} ${steam === "hero" ? styles.hero : ""} ${steam === "hint" ? styles.hint : ""}`}
        style={mediaStyle}
        aria-hidden={decorative || undefined}
        data-testid="food-motion-media"
        data-motion-active={continuousMotion ? "true" : "false"}
        data-reduced-motion={reducedMotion ? "true" : "false"}
        data-save-data={saveData ? "true" : "false"}
      >
        {showVideo ? (
          <video
            className={styles.video}
            autoPlay
            muted
            loop
            playsInline
            poster={desktopSrc}
            preload="metadata"
          >
            <source src={videoSrc} type={videoType} />
          </video>
        ) : (
          <m.picture
            className={styles.picture}
            animate={controls}
            whileHover={hoverMotion}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {mobileImage && (
              <source media="(max-width: 640px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps provides optimized srcSet/sizes for this responsive picture. */}
            <img {...desktopImageProps} alt={desktopAlt} className={styles.image} style={mediaStyle} />
          </m.picture>
        )}

        {showSteam && (
          <div className={styles.steamLayer} aria-hidden="true" data-testid="food-steam-layer">
            <m.span
              className={`${styles.steam} ${styles.steamOne}`}
              animate={{ opacity: [0, 0.23, 0], x: [0, 8, -4], y: [10, -30, -66], scaleX: [0.88, 1.12, 0.92] }}
              transition={{ duration: 6.8, ease: "easeInOut", repeat: Infinity }}
            />
            {steam === "hero" && (
              <>
                <m.span
                  className={`${styles.steam} ${styles.steamTwo}`}
                  animate={{ opacity: [0, 0.18, 0], x: [0, -9, 5], y: [14, -35, -72], scaleX: [1, 0.88, 1.08] }}
                  transition={{ duration: 7.8, delay: 0.9, ease: "easeInOut", repeat: Infinity }}
                />
                <m.span
                  className={`${styles.steam} ${styles.steamThree}`}
                  animate={{ opacity: [0, 0.15, 0], x: [0, 7, -6], y: [8, -26, -60], scaleX: [0.92, 1.14, 0.9] }}
                  transition={{ duration: 8.6, delay: 1.8, ease: "easeInOut", repeat: Infinity }}
                />
              </>
            )}
          </div>
        )}
      </div>
    </LazyMotion>
  );
}
