"use client";

import { useEffect, useState } from "react";

const KEY = "fn-motion";

/**
 * Visible Pause/Play control for the looping animation (chapter marquee, drift,
 * laser glow, floating book). Hidden when the visitor prefers reduced motion,
 * since those animations are already off for them.
 */
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    setPaused(document.documentElement.dataset.motion === "paused");
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (reduced) return null;

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    document.documentElement.dataset.motion = next ? "paused" : "running";
    try {
      localStorage.setItem(KEY, next ? "paused" : "running");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="fixed bottom-4 left-4 z-50 flex min-h-9 items-center gap-2 rounded-[3px] border border-ink-line bg-ink/80 px-3.5 py-2 font-sans text-xs font-semibold text-paper backdrop-blur-md transition hover:text-amber"
    >
      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
        {paused ? <path d="M3 1.5v9L10.5 6z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
      </svg>
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
