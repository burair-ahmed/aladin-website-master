"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import styles from "./signature-dish-theatre.module.css";

const signatures = [
  {
    name: "Lamb Shank Nihari",
    image: "/assets/nihari.png",
    copy: "Lamb cooked low and slow in a deeply spiced gravy, finished with ginger, green chilli and fresh coriander.",
  },
  {
    name: "Haleem",
    image: "/assets/haleem.png",
    copy: "A slow-cooked blend of meat, grains and lentils, worked until rich, smooth and full of depth.",
  },
  {
    name: "Karachi Qorma",
    image: "/assets/qorma.png",
    copy: "A fragrant Karachi-style qorma with slow-cooked meat, a deeply spiced gravy and a savoury, balanced finish.",
  },
] as const;

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

function Steam({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div className={styles.steam} aria-hidden="true" data-menu-steam>
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          animate={{
            opacity: [0, 0.22 - index * 0.025, 0],
            x: [0, index % 2 === 0 ? 9 : -7, index % 2 === 0 ? -4 : 5],
            y: [18, -18, -58],
            scaleX: [0.8, 1.12, 0.9],
          }}
          transition={{
            duration: 5.2 + index * 0.5,
            delay: index * 1.15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function SignatureDishTheatre() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [saveData, setSaveData] = useState(true);

  useEffect(() => {
    const connection = (navigator as NavigatorWithConnection).connection;
    const updateSaveData = () => setSaveData(Boolean(connection?.saveData));
    updateSaveData();
    connection?.addEventListener("change", updateSaveData);
    return () => connection?.removeEventListener("change", updateSaveData);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (reducedMotion || saveData) {
      root.dataset.menuMotion = reducedMotion ? "reduced" : "save-data";
      root.dataset.menuLenis = "false";
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    const setup = async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const lenis = desktop
        ? new Lenis({
            duration: 1,
            smoothWheel: true,
            syncTouch: false,
            wheelMultiplier: 0.92,
          })
        : null;
      const ticker = (time: number) => lenis?.raf(time * 1000);

      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(ticker);
        gsap.ticker.lagSmoothing(0);
      }

      const context = gsap.context(() => {
        const scenes = gsap.utils.toArray<HTMLElement>("[data-menu-scene]");
        scenes.forEach((scene) => {
          const visual = scene.querySelector<HTMLElement>("[data-menu-visual]");
          const image = scene.querySelector<HTMLElement>("[data-menu-image]");
          const copy = scene.querySelector<HTMLElement>("[data-menu-copy]");
          const glow = scene.querySelector<HTMLElement>("[data-menu-glow]");

          if (!visual || !image || !copy) return;

          if (desktop) {
            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: scene,
                start: "top 82%",
                end: "bottom 28%",
                scrub: 1,
              },
            });
            timeline
              .fromTo(
                visual,
                { autoAlpha: 0.72, clipPath: "inset(7% 0 7% 0)" },
                { autoAlpha: 1, clipPath: "inset(0% 0 0% 0)", ease: "power2.out" },
                0,
              )
              .fromTo(
                image,
                { scale: 1.11, yPercent: -3 },
                { scale: 1.025, yPercent: 3, ease: "none" },
                0,
              )
              .fromTo(
                copy,
                { autoAlpha: 0.45, y: 44 },
                { autoAlpha: 1, y: 0, ease: "power3.out" },
                0.05,
              );
            if (glow) {
              timeline.fromTo(glow, { xPercent: -12, autoAlpha: 0.32 }, { xPercent: 12, autoAlpha: 0.68, ease: "sine.inOut" }, 0);
            }
          } else {
            gsap.fromTo(
              [visual, copy],
              { autoAlpha: 0, y: 28 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.78,
                stagger: 0.12,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: scene,
                  start: "top 86%",
                  once: true,
                },
              },
            );
            gsap.fromTo(
              image,
              { scale: 1.07 },
              {
                scale: 1.015,
                duration: 1.05,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: scene,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          }
        });
      }, root);

      root.dataset.menuMotion = "active";
      root.dataset.menuLenis = lenis ? "true" : "false";
      ScrollTrigger.refresh();

      cleanup = () => {
        context.revert();
        if (lenis) {
          gsap.ticker.remove(ticker);
          lenis.destroy();
        }
        delete root.dataset.menuMotion;
        delete root.dataset.menuLenis;
      };
    };

    void setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [reducedMotion, saveData]);

  const motionEnabled = !reducedMotion && !saveData;

  return (
    <section id="signatures" className={styles.theatre} ref={rootRef} aria-labelledby="signature-theatre-title">
      <div className={styles.intro}>
        <p className="eyebrow">ALADIN’S signatures</p>
        <h2 id="signature-theatre-title">Signature Dish Theatre</h2>
        <p>Three Karachi favourites. Patient cooking, confident flavour and a presentation designed to keep the food at centre stage.</p>
      </div>
      <div className={styles.scenes}>
        {signatures.map((dish, index) => (
          <article className={styles.scene} data-menu-scene key={dish.name}>
            <div className={styles.visual} data-menu-visual>
              <div className={styles.glow} data-menu-glow aria-hidden="true" />
              <div className={styles.image} data-menu-image>
                <Image
                  src={dish.image}
                  alt={`Modern presentation of ${dish.name} at ALADIN’S`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 62vw"
                />
              </div>
              <Steam enabled={motionEnabled} />
              <span className={styles.frame} aria-hidden="true" />
            </div>
            <div className={styles.copy} data-menu-copy>
              <span className={styles.index}>0{index + 1}</span>
              <p className={styles.label}>ALADIN’S Signature</p>
              <h3>{dish.name}</h3>
              <p>{dish.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
