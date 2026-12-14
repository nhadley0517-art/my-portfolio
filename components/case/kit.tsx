"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import ScrollReveal from "@/components/ScrollReveal";

/* The case study kit. One system every case study is built from, so they
 * read as the same hand made them:
 *
 *  - One column, centered on the page, and everything inside it shares a
 *    single left edge. Text stops at a reading measure; media runs the full
 *    column. Nothing is centered on its own, so nothing jumps.
 *  - A white page, media on soft gray panels with 12px corners.
 *  - Warm grays for text: ink for headlines, a softer brown-gray for body,
 *    a lighter one for labels and captions.
 *  - Every block has the same shape: a small label, a one-line headline that
 *    makes a claim, a sentence or three, then the media and a short caption.
 *  - One rhythm for space: the same gaps everywhere, so the page breathes
 *    evenly instead of in bursts. */

export const CASE = {
  bg: "#FFFFFF",
  panel: "#F8F8F8",
  ink: "#171717",
  body: "#635D58",
  label: "#928C88",
  hair: "rgba(23,23,23,0.08)",
  column: 960,
  measure: 510,
  radius: 12,
};

/** The page itself: white, one centered column. */
export function CasePage({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <div className="ck" style={{ ["--ck-accent" as string]: accent } as CSSProperties}>
      {children}
      <style>{KIT_CSS}</style>
    </div>
  );
}

/** Title, summary and the facts, then the hero media. */
export function CaseHeader({
  icon,
  year,
  title,
  summary,
  lede,
  facts,
  children,
}: {
  icon?: ReactNode;
  year: string;
  title: string;
  summary: ReactNode;
  lede?: ReactNode;
  facts: { label: string; lines: ReactNode[] }[];
  children?: ReactNode;
}) {
  return (
    <header className="ck-head">
      <ScrollReveal>
        <div className="ck-head-top">
          {icon && <div className="ck-icon">{icon}</div>}
          <p className="ck-year">{year}</p>
        </div>
        <div className="ck-head-grid">
          <div>
            <h1 className="ck-title">{title}</h1>
            <p className="ck-text is-ink">{summary}</p>
            {lede && <p className="ck-text is-ink">{lede}</p>}
          </div>
          <dl className="ck-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                {f.lines.map((l, i) => (
                  <dd key={i}>{l}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </ScrollReveal>
      {children && <div className="ck-hero">{children}</div>}
    </header>
  );
}

/** One block: label, headline, body, then media. `id` makes it a section
 *  the side nav can jump to. */
export function Block({ id, label, heading, children, media }: { id?: string; label: string; heading: string; children?: ReactNode; media?: ReactNode }) {
  return (
    <section id={id} className="ck-block">
      <ScrollReveal>
        <p className="ck-label">{label}</p>
        <h2 className="ck-heading">{heading}</h2>
        {children && <div className="ck-body">{children}</div>}
      </ScrollReveal>
      {media && (
        <ScrollReveal delay={0.04}>
          <div className="ck-media">{media}</div>
        </ScrollReveal>
      )}
    </section>
  );
}

/** Two blocks side by side, for ideas that belong together. Stacks on a phone. */
export function Pair({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="ck-pair">
      {children}
    </section>
  );
}

/** One half of a Pair. */
export function Half({ label, heading, children, media }: { label: string; heading: string; children?: ReactNode; media?: ReactNode }) {
  return (
    <div className="ck-half">
      <ScrollReveal>
        <p className="ck-label">{label}</p>
        <h2 className="ck-heading">{heading}</h2>
        {children && <div className="ck-body">{children}</div>}
      </ScrollReveal>
      {media && (
        <ScrollReveal delay={0.04}>
          <div className="ck-media">{media}</div>
        </ScrollReveal>
      )}
    </div>
  );
}

/** A soft gray panel that holds one piece of media, centered in it. */
export function Panel({ children, tall, flush, style, className }: { children: ReactNode; tall?: boolean; flush?: boolean; style?: CSSProperties; className?: string }) {
  return (
    <div className={`ck-panel${tall ? " is-tall" : ""}${flush ? " is-flush" : ""}${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </div>
  );
}

/** Panels side by side, 8px apart. `split` is each panel's share. */
export function PanelRow({ children, split = [1, 1] }: { children: ReactNode[]; split?: number[] }) {
  return (
    <div className="ck-row" style={{ gridTemplateColumns: split.map((s) => `minmax(0, ${s}fr)`).join(" ") }}>
      {children}
    </div>
  );
}

/** A looping screen recording. It loads and plays only while it's near the
 *  screen, since a case study can hold ten of them. `eager` loads it right
 *  away, for a hero. */
export function LoopVideo({ src, label, ratio = "16 / 9", eager }: { src: string; label: string; ratio?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.getAttribute("src")) v.setAttribute("src", src);
          v.play().catch(() => {});
        } else v.pause();
      },
      { root: v.closest(".bento-overlay-scroll"), rootMargin: "300px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <video disablePictureInPicture
      ref={ref}
      src={eager ? src : undefined}
      autoPlay={eager}
      aria-label={label}
      preload={eager ? "auto" : "none"}
      muted
      loop
      playsInline
      style={{ display: "block", width: "100%", aspectRatio: ratio, objectFit: "cover", background: CASE.panel }}
    />
  );
}

export function Caption({ children }: { children: ReactNode }) {
  return <p className="ck-caption">{children}</p>;
}

/** Lays out a drawing at a fixed design size and scales it down to fit
 *  whatever room it's given, with a transform, so a diagram keeps its exact
 *  proportions from a phone to a wide screen. */
export function Fit({
  width,
  height,
  narrow,
  children,
}: {
  width: number;
  height: number;
  /** A second drawing for small screens, used once the wide one would have
   *  to shrink past ~72% (where its text stops being readable). */
  narrow?: { width: number; height: number };
  children: ReactNode | ((narrow: boolean) => ReactNode);
}) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setRoom(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const isNarrow = !!narrow && room !== null && room < width * 0.72;
  const size = isNarrow ? narrow! : { width, height };
  const scale = room === null ? 1 : Math.min(1, room / size.width);
  return (
    <div ref={box} className="ck-fit">
      <div style={{ width: size.width * scale, height: size.height * scale, margin: "0 auto" }}>
        <div style={{ width: size.width, height: size.height, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
          {typeof children === "function" ? children(isNarrow) : children}
        </div>
      </div>
    </div>
  );
}

const KIT_CSS = `
  .ck {
    --ck-bg: ${CASE.bg};
    --ck-panel: ${CASE.panel};
    --ck-ink: ${CASE.ink};
    --ck-body: ${CASE.body};
    --ck-label: ${CASE.label};
    --ck-hair: ${CASE.hair};
    background: var(--ck-bg);
    color: var(--ck-ink);
    font-family: var(--font-geist-sans), -apple-system, "Segoe UI", system-ui, sans-serif;
    padding: 96px 24px 120px;
  }
  .ck > * { max-width: ${CASE.column}px; margin-left: auto; margin-right: auto; }

  /* Type: three sizes, three grays. */
  .ck-text, .ck-body p { margin: 0; max-width: ${CASE.measure}px; font-size: 17px; line-height: 1.6; letter-spacing: 0.005em; color: var(--ck-body); }
  .ck-text.is-ink { color: var(--ck-ink); }
  .ck-text + .ck-text, .ck-body p + p { margin-top: 14px; }
  .ck-body strong { font-weight: 500; color: var(--ck-ink); }
  .ck-label { margin: 0 0 4px; font-size: 15px; line-height: 1.6; color: var(--ck-label); }
  .ck-heading { margin: 0 0 10px; max-width: ${CASE.measure + 40}px; font-size: 21px; font-weight: 500; line-height: 1.4; letter-spacing: -0.01em; color: var(--ck-ink); }
  .ck-caption { margin: 16px 0 0; font-size: 15px; line-height: 1.5; color: var(--ck-label); text-align: center; }

  /* Header */
  .ck-head-top { display: flex; align-items: center; gap: 16px; margin-bottom: 40px; }
  .ck-icon { width: 56px; height: 56px; border-radius: 14px; overflow: hidden; flex: none; }
  .ck-icon img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .ck-year { margin: 0; font-size: 15px; color: var(--ck-label); }
  .ck-head-grid { display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 48px; }
  .ck-title { margin: 0 0 12px; font-size: 21px; font-weight: 500; letter-spacing: -0.01em; color: var(--ck-ink); }
  .ck-facts { display: grid; gap: 18px; margin: 0; align-content: start; }
  .ck-facts dt { margin: 0 0 2px; font-size: 15px; color: var(--ck-label); }
  .ck-facts dd { margin: 0; font-size: 15px; line-height: 1.6; color: var(--ck-ink); }
  .ck-hero { margin-top: 56px; }

  /* Blocks: the one rhythm. */
  .ck-block, .ck-pair { margin-top: 128px; scroll-margin-top: 32px; }
  .ck-media { margin-top: 36px; }
  .ck-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .ck-pair .ck-half:nth-child(2) > :first-child { padding-left: 0; }
  .ck-half { display: flex; flex-direction: column; }
  /* Media sits at the bottom so paired panels line up; text alone stays at the top. */
  .ck-half > :last-child:not(:first-child) { margin-top: auto; }
  .ck-half .ck-body p, .ck-half .ck-heading { max-width: 420px; }
  .ck-half .ck-media { margin-top: 36px; }

  /* Panels */
  .ck-panel {
    position: relative; display: grid; place-items: center;
    /* One column that can't grow past the panel, so a drawing inside is
       measured against the room it actually has, and scales to fit. */
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    /* The panel fits what it holds. A fixed height left small drawings
       floating in a big gray box. Phones ask for room with is-tall. */
    min-height: 0; padding: 64px 40px;
    border-radius: ${CASE.radius}px; background: var(--ck-panel); overflow: hidden;
  }
  .ck-panel.is-tall { min-height: 640px; }
  .ck-panel.is-flush { padding: 0; min-height: 0; }
  .ck-panel.is-flush > img, .ck-panel.is-flush > video { display: block; width: 100%; height: auto; }
  .ck-row { display: grid; gap: 8px; }
  .ck-fit { width: 100%; min-width: 0; overflow: hidden; }

  @media (max-width: 760px) {
    .ck { padding: 56px 20px 80px; }
    .ck-head-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
    .ck-block, .ck-pair { margin-top: 88px; }
    .ck-pair { grid-template-columns: minmax(0, 1fr); gap: 88px; }
    .ck-row { grid-template-columns: minmax(0, 1fr) !important; }
    .ck-panel { min-height: 0; padding: 32px 16px; }
    .ck-panel.is-tall { min-height: 0; }
    .ck-text, .ck-body p { font-size: 16px; }
    .ck-heading { font-size: 19px; }
  }
`;
