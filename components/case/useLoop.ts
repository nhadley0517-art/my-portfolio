"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/* A looping diagram, told as a short story: pieces arrive in order, the
 * finished picture holds long enough to read, then everything leaves
 * together and it starts again.
 *
 * Mark each piece in the markup:
 *   data-at="0.2"    when it arrives, as a share of the cycle
 *   data-fx="rise"   how: rise (up 8px, out of a 2px blur), fade, pop
 *                    (from 96%), grow-x / grow-y (a line drawing itself)
 *   data-out="0.5"   optional: leave early, for something that only
 *                    passes through (a highlight moving between steps)
 *
 * Entrances ease out over ~380ms. Only transform, opacity and a 2px blur
 * move, through the Web Animations API, so it runs off the main thread.
 * Every loop starts together and pauses together, so a diagram can never
 * drift out of step with itself. Off screen it pauses; with reduced motion
 * it shows the finished picture, which is how the markup is styled at rest. */

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const ENTER_MS = 380;
const EXIT_MS = 320;

type Frame = Keyframe;
const FROM: Record<string, Frame> = {
  rise: { opacity: 0, transform: "translateY(8px)", filter: "blur(2px)" },
  fade: { opacity: 0 },
  pop: { opacity: 0, transform: "scale(0.96)" },
  "grow-x": { opacity: 1, transform: "scaleX(0)" },
  "grow-y": { opacity: 1, transform: "scaleY(0)" },
};
const TO: Record<string, Frame> = {
  rise: { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
  fade: { opacity: 1 },
  pop: { opacity: 1, transform: "scale(1)" },
  "grow-x": { opacity: 1, transform: "scaleX(1)" },
  "grow-y": { opacity: 1, transform: "scaleY(1)" },
};

export function useLoop<T extends HTMLElement>(cycle: number, exitAt = 0.9) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || reduced) return;
    const ms = cycle * 1000;
    const enter = ENTER_MS / ms;
    const leave = EXIT_MS / ms;

    const anims = [...root.querySelectorAll<HTMLElement>("[data-at]")].map((el) => {
      const fx = el.dataset.fx ?? "rise";
      const at = parseFloat(el.dataset.at ?? "0");
      const out = el.dataset.out ? parseFloat(el.dataset.out) : exitAt;
      const a = Math.min(at, out - 0.002);
      const b = Math.min(at + enter, out - 0.001);
      const c = out;
      const d = Math.min(out + leave, 0.999);
      const from = FROM[fx];
      const to = TO[fx];
      const gone = { ...to, opacity: 0 };
      const frames: Frame[] = [
        { ...from, offset: 0 },
        { ...from, offset: a, easing: EASE_OUT },
        { ...to, offset: b },
        { ...to, offset: c, easing: EASE_OUT },
        { ...gone, offset: d },
        // Stays gone to the end; the wrap back to `from` happens invisibly.
        { ...gone, offset: 1 },
      ];
      return el.animate(frames, { duration: ms, iterations: Infinity });
    });

    const io = new IntersectionObserver(
      ([e]) => anims.forEach((an) => (e.isIntersecting ? an.play() : an.pause())),
      { root: root.closest(".bento-overlay-scroll") }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      anims.forEach((an) => an.cancel());
    };
  }, [cycle, exitAt, reduced]);

  return ref;
}
