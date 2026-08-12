"use client";

import { useEffect, useState } from "react";

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

export function HomepageCinematicMotion() {
  const [reducedMotion, setReducedMotion] = useState(true);
  const [saveData, setSaveData] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const connection = (navigator as NavigatorWithConnection).connection;
    const updateSaveData = () => setSaveData(Boolean(connection?.saveData));
    updateSaveData();
    connection?.addEventListener("change", updateSaveData);
    return () => connection?.removeEventListener("change", updateSaveData);
  }, []);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-homepage-motion-root]");
    if (!root) return;

    if (reducedMotion || saveData) {
      root.dataset.cinematicMotion = reducedMotion ? "reduced" : "save-data";
      root.dataset.lenisActive = "false";
      return;
    }

    let disposed = false;
    let cleanup = () => {};

    const setupMotion = async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      const lenis = desktop
        ? new Lenis({
            duration: 1.05,
            smoothWheel: true,
            syncTouch: false,
            wheelMultiplier: 0.9,
          })
        : null;
      const lenisTicker = (time: number) => lenis?.raf(time * 1000);

      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(lenisTicker);
        gsap.ticker.lagSmoothing(0);
      }

      const context = gsap.context(() => {
        const hero = root.querySelector<HTMLElement>("[data-home-hero]");
        const heroDepth = root.querySelector<HTMLElement>("[data-home-hero-depth]");
        const heroGlow = root.querySelector<HTMLElement>("[data-home-hero-glow]");
        const heroCopy = hero?.querySelector<HTMLElement>(".hero-copy");

        if (hero && heroCopy) {
          const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
          heroTimeline
            .fromTo(heroCopy.querySelector(".eyebrow"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.58 })
            .fromTo(heroCopy.querySelector("h1"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.82 }, "-=0.36")
            .fromTo(heroCopy.querySelector(".rule"), { autoAlpha: 0, scaleX: 0, transformOrigin: "left center" }, { autoAlpha: 1, scaleX: 1, duration: 0.58 }, "-=0.52")
            .fromTo(heroCopy.querySelector("p:not(.eyebrow)"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.65 }, "-=0.38")
            .fromTo(heroCopy.querySelectorAll(".actions a"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.52, stagger: 0.1 }, "-=0.4");
        }

        if (hero && heroDepth) {
          gsap.fromTo(
            heroDepth,
            { yPercent: -1.5, scale: 1.015 },
            {
              yPercent: 7,
              scale: 1.045,
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.9,
              },
            },
          );
        }

        if (hero && heroGlow) {
          const glowTween = gsap.fromTo(
            heroGlow,
            { autoAlpha: 0.3, scale: 0.96, xPercent: -2 },
            { autoAlpha: 0.62, scale: 1.08, xPercent: 2, duration: 4.8, ease: "sine.inOut", repeat: -1, yoyo: true },
          );
          ScrollTrigger.create({
            trigger: hero,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => glowTween.play(),
            onEnterBack: () => glowTween.play(),
            onLeave: () => glowTween.pause(),
            onLeaveBack: () => glowTween.pause(),
          });
        }

        const promiseItems = gsap.utils.toArray<HTMLElement>("[data-home-promise]");
        if (promiseItems.length) {
          gsap.fromTo(
            promiseItems,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.11,
              ease: "power3.out",
              scrollTrigger: {
                trigger: promiseItems[0].parentElement,
                start: "top 90%",
                once: true,
              },
            },
          );
        }

        const dishCards = gsap.utils.toArray<HTMLElement>("[data-home-dish-card]");
        if (dishCards.length) {
          gsap.fromTo(
            dishCards,
            { autoAlpha: 0, y: desktop ? 38 : 26, clipPath: "inset(9% 0 0 0)" },
            {
              autoAlpha: 1,
              y: 0,
              clipPath: "inset(0% 0 0 0)",
              duration: 0.86,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: {
                trigger: dishCards[0].parentElement,
                start: "top 78%",
                once: true,
              },
            },
          );
        }

        const revealSections = gsap.utils.toArray<HTMLElement>("[data-home-reveal]");
        revealSections.forEach((section) => {
          const media = section.querySelector<HTMLElement>("[data-home-reveal-media]");
          const copy = section.querySelector<HTMLElement>("[data-home-reveal-copy]");
          const image = media?.querySelector<HTMLElement>("img");
          const direction = section.dataset.homeDirection === "right" ? 1 : -1;
          const variant = section.dataset.homeReveal;
          const clipStart = variant === "canteen" ? "inset(0 0 0 14%)" : "inset(0 12% 0 0)";
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 76%",
              once: true,
            },
          });

          if (media) {
            timeline.fromTo(
              media,
              { autoAlpha: 0, x: direction * (desktop ? 58 : 28), clipPath: clipStart },
              { autoAlpha: 1, x: 0, clipPath: "inset(0 0 0 0)", duration: 0.92, ease: "power3.out" },
            );
          }
          if (copy) {
            timeline.fromTo(
              copy,
              { autoAlpha: 0, x: direction * (desktop ? -34 : -18), y: variant === "franchise" ? 18 : 0 },
              { autoAlpha: 1, x: 0, y: 0, duration: 0.76, ease: "power3.out" },
              "-=0.58",
            );
          }

          if (image && desktop) {
            gsap.fromTo(
              image,
              { yPercent: -3, scale: 1.04 },
              {
                yPercent: 3,
                scale: 1.075,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.1,
                },
              },
            );
          }
        });

        const experienceItems = root.querySelectorAll<HTMLElement>("[data-home-experience] .feature-list li");
        if (experienceItems.length) {
          gsap.fromTo(
            experienceItems,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.58,
              stagger: 0.09,
              ease: "power2.out",
              scrollTrigger: {
                trigger: experienceItems[0].parentElement,
                start: "top 84%",
                once: true,
              },
            },
          );
        }
      }, root);

      root.dataset.cinematicMotion = "active";
      root.dataset.lenisActive = lenis ? "true" : "false";
      ScrollTrigger.refresh();

      cleanup = () => {
        context.revert();
        if (lenis) {
          gsap.ticker.remove(lenisTicker);
          lenis.destroy();
        }
        delete root.dataset.cinematicMotion;
        delete root.dataset.lenisActive;
      };
    };

    void setupMotion();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [reducedMotion, saveData]);

  return null;
}
