"use client";

import React, { useEffect, useRef } from "react";
import lottie, { type AnimationItem } from "lottie-web";

export default function GlowingFishLoader({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let anim: AnimationItem | null = null;

    anim = lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: !prefersReduced,
      autoplay: !prefersReduced,
      path: "/loaders-jsons/glowing-fish-theme.json",
      rendererSettings: {
        preserveAspectRatio: "xMidYMid meet",
        progressiveLoad: true,
      },
    });

    if (prefersReduced) {
      anim.addEventListener("DOMLoaded", () => {
        anim?.goToAndStop(0, true);
      });
    }

    return () => {
      anim?.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
    />
  );
}

