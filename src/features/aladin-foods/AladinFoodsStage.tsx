"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { heroProducts } from "@/data/aladin-foods-products";
import styles from "./aladin-foods-stage.module.css";

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

export function AladinFoodsStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [saveData, setSaveData] = useState(true);
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, { stiffness: 150, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYValue, { stiffness: 150, damping: 24, mass: 0.5 });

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
      root.dataset.foodsMotion = reducedMotion ? "reduced" : "save-data";
      root.dataset.foodsLenis = "false";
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
        gsap.fromTo(
          "[data-product-pack]",
          { autoAlpha: 0, y: 42, scale: 0.94 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.12,
            delay: 0.15,
            ease: "power3.out",
          },
        );

        if (desktop) {
          gsap.fromTo(
            "[data-product-depth]",
            { yPercent: -1.5 },
            {
              yPercent: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        }
      }, root);

      root.dataset.foodsMotion = "active";
      root.dataset.foodsLenis = lenis ? "true" : "false";
      ScrollTrigger.refresh();

      cleanup = () => {
        context.revert();
        if (lenis) {
          gsap.ticker.remove(ticker);
          lenis.destroy();
        }
        delete root.dataset.foodsMotion;
        delete root.dataset.foodsLenis;
      };
    };

    void setup();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [reducedMotion, saveData]);

  const motionEnabled = !reducedMotion && !saveData;

  function updateTilt(event: React.PointerEvent<HTMLDivElement>) {
    if (!motionEnabled || !window.matchMedia("(min-width: 1024px) and (hover: hover)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rotateXValue.set(y * -3);
    rotateYValue.set(x * 3);
  }

  function resetTilt() {
    rotateXValue.set(0);
    rotateYValue.set(0);
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <motion.div
        className={styles.stage}
        data-foods-stage
        data-product-depth
        onPointerMove={updateTilt}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        role="group"
        aria-label="Featured Aladin Foods Tin Pack products"
      >
        <div className={styles.stageGlow} aria-hidden="true" />
        <div className={styles.shelf} aria-hidden="true" />
        {heroProducts.map((product, index) => (
          <figure
            className={`${styles.pack} ${styles[`pack${index + 1}`]}`}
            data-product-pack
            key={product.slug}
          >
            <Image
              src={product.image}
              alt={product.alt}
              width={product.displayDimensions[0]}
              height={product.displayDimensions[1]}
              sizes="(max-width: 760px) 42vw, (max-width: 1100px) 24vw, 280px"
              priority
            />
          </figure>
        ))}
        {motionEnabled ? (
          <motion.span
            className={styles.lightSweep}
            aria-hidden="true"
            animate={{ x: ["-150%", "170%"], opacity: [0, 0.42, 0] }}
            transition={{ duration: 2.2, delay: 1.5, repeat: Infinity, repeatDelay: 6.8, ease: "easeInOut" }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
