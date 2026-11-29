"use client";

import { useEffect, useState } from "react";

export default function MotionController() {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(preference.matches);
    const updateVisibility = () =>
      root.classList.toggle("page-hidden", document.hidden);
    updatePreference();
    updateVisibility();
    setReady(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("motion-paused", !entry.isIntersecting);
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target
              .querySelectorAll(".reveal")
              .forEach((node) => node.classList.add("is-visible"));
          }
        }
      },
      { threshold: 0 },
    );
    document
      .querySelectorAll("main section")
      .forEach((section) => observer.observe(section));
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
      root.classList.remove("js", "page-hidden");
      delete root.dataset.motion;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.classList.add("js");
    root.dataset.motion = reduced ? "reduced" : paused ? "paused" : "running";
    window.dispatchEvent(new Event("marketing-motion-change"));
  }, [ready, paused, reduced]);

  return (
    <button
      type="button"
      className="motion-toggle"
      hidden={!ready}
      aria-pressed={paused}
      disabled={reduced}
      onClick={() => setPaused((value) => !value)}
    >
      {reduced
        ? "Movimiento reducido"
        : paused
          ? "Activar animaciones"
          : "Pausar animaciones"}
    </button>
  );
}
