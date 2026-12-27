"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { SideNav } from "@/components/hadley/side-nav";
import { SegmentedControl } from "@/components/hadley/segmented-control";
import { CharacterDemo, ProfileDemo, SearchDemo } from "@/components/craft/demos";
import { PosterDeck, Reveal, reducedMotion } from "@/components/craft/dither";

/** Colored stages behind the live pieces, matched to what's in them. One word
 *  puts them all back on the site's gray. */
const TINTED = true;

const TWEET = "https://x.com/NoahUXUI/status/";

type TileProps = {
  title: string;
  meta: string;
  /** Used for the hover ring, like the rest of the site. */
  color: string;
  /** The stage behind a live piece. */
  stage?: string;
  /** Width over height. The last tile in a column stretches past it, so all
   *  four columns end on the same line. */
  ratio: number;
  /** Where it goes when the tile is one big link. */
  href?: string;
  /** Place in the single phone column, where the films lead. */
  order: number;
  children: ReactNode;
};

function PlayTile({ title, meta, color, stage, ratio, href, order, children }: TileProps) {
  const style = {
    "--c": color,
    "--stage": TINTED && stage ? stage : "#EBEBED",
    "--ratio": ratio,
    "--o": order,
  } as CSSProperties;
  return (
    <div className={href ? "pg-tile is-link" : "pg-tile"} style={style}>
      <div className="pg-stage">
        <Reveal>{children}</Reveal>
      </div>
      <p className="pg-cap">
        <span className="c-chip">{title}</span> <span>{meta}</span>
        {href && (
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M5 11 11 5M6 5h5v5" />
          </svg>
        )}
      </p>
      {/* The link lies over the tile, so a piece with links of its own can
          still be shown inside. */}
      {href && <a className="pg-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}, ${meta} (opens in a new tab)`} />}
    </div>
  );
}

/** A silent clip. It loads as it nears the screen and only runs while it's on
 *  it, so a wall of video stays light. Reduced motion keeps the still. */
export function Clip({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: "120px" });

  useEffect(() => {
    const v = ref.current;
    if (!v || reducedMotion()) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  return (
    <video
      ref={ref}
      className="pg-clip"
      src={`/craft/play/${name}.mp4`}
      poster={`/craft/play/${name}.webp`}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden
    />
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const GROUPS = [
  { label: "Buttons", icon: icon("M3.5 5.5h9a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z") },
  { label: "Inputs", icon: icon("M6 3.5h4M8 3.5v9M6 12.5h4") },
  { label: "Menus", icon: icon("M3 4.5h10M3 8h10M3 11.5h6") },
  { label: "Lists", icon: icon("M6 4.5h7M6 8h7M6 11.5h7M3 4.5h.01M3 8h.01M3 11.5h.01") },
  { label: "Cards", icon: icon("M3.5 3h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z") },
];

const LIB_VIEWS = [
  { value: "gallery", label: "Gallery" },
  { value: "index", label: "Index" },
];

/** The library, shown with two of its own pieces: the side nav walks its
 *  groups, folds, and opens again while the switch above flips with it. Only a preview; the whole tile is the link. */
function LibraryPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [step, setStep] = useState(0);
  const n = GROUPS.length;

  useEffect(() => {
    if (!inView || reducedMotion()) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (n + 2)), 1500);
    return () => clearInterval(id);
  }, [inView, n]);

  return (
    <div ref={ref} className="pg-center is-stack" inert>
      <SegmentedControl options={LIB_VIEWS} value={step >= n ? "index" : "gallery"} onValueChange={() => {}} radius={10} />
      <SideNav title="hadley.dev" items={GROUPS} active={GROUPS[Math.min(step, n - 1)].label} collapsed={step >= n} radius={12} />
    </div>
  );
}

/** Four columns of things made for their own sake. The columns come in pairs,
 *  so narrower screens fold to two, then one, without leaving holes. */
export default function Playground() {
  return (
    <div className="pg">
      <div className="pg-half">
        <div className="pg-col">
          <PlayTile order={1} title="Crew" meta="My Claude Code workspace" color="#7A45FF" ratio={16 / 10} href={`${TWEET}2135837263661781406`}>
            <Clip name="crew" />
          </PlayTile>
          <PlayTile order={7} title="Character Limit" meta="Try it" color="#FF5A1F" stage="#FF5A1F" ratio={1}>
            <div className="pg-center">
              <CharacterDemo />
            </div>
          </PlayTile>
          <PlayTile order={10} title="Posters" meta="Made outside any brief" color="#FFB800" ratio={3 / 4}>
            <PosterDeck />
          </PlayTile>
        </div>
        <div className="pg-col">
          <PlayTile order={2} title="Oura" meta="App concept" color="#B8893B" ratio={4 / 5} href={`${TWEET}2132679880928297060`}>
            <Clip name="oura" />
          </PlayTile>
          <PlayTile order={6} title="Loop" meta="Pixel art as music" color="#FF2E93" ratio={4 / 3} href="https://loop-music-studio.vercel.app">
            <Clip name="loop" />
          </PlayTile>
          <PlayTile order={8} title="Search Bar" meta="Type to filter" color="#1F6BFF" stage="#1F6BFF" ratio={0.9}>
            <div className="pg-center">
              <div className="pg-search">
                <SearchDemo />
              </div>
            </div>
          </PlayTile>
        </div>
      </div>
      <div className="pg-half">
        <div className="pg-col">
          <PlayTile order={3} title="Emberwood" meta="A game, play it" color="#00B85C" ratio={4 / 3} href="https://emberwood-blush.vercel.app">
            <Clip name="emberwood" />
          </PlayTile>
          <PlayTile order={11} title="Still" meta="Concept TV interface" color="#FF5A1F" ratio={16 / 10}>
            <Clip name="still" />
          </PlayTile>
          <PlayTile order={9} title="Profile Card" meta="Component" color="#7A45FF" stage="#8CC7E8" ratio={4 / 5}>
            <div className="pg-center">
              <div className="pg-profile">
                <ProfileDemo still />
              </div>
            </div>
          </PlayTile>
        </div>
        <div className="pg-col">
          <PlayTile order={4} title="X" meta="Video replies concept" color="#1F6BFF" ratio={4 / 5} href={`${TWEET}2133387314768605264`}>
            <Clip name="x-replies" />
          </PlayTile>
          <PlayTile order={5} title="hadley.dev" meta="My component library" color="#FFB800" stage="#FFB800" ratio={4 / 5} href="https://hadley-dev.vercel.app">
            <LibraryPreview />
          </PlayTile>
        </div>
      </div>

      <style>{`
        .pg, .pg-half { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .pg-col { display: flex; flex-direction: column; gap: 20px; min-width: 0; }
        .pg-tile { position: relative; display: flex; flex-direction: column; min-width: 0; color: inherit; text-decoration: none; }
        .pg-col > :last-child { flex: 1; }
        .pg-stage {
          position: relative;
          display: block;
          flex: 1 0 auto;
          aspect-ratio: var(--ratio);
          border-radius: 12px;
          overflow: hidden;
          background: var(--stage);
          outline: 2px solid transparent;
          transition: outline-color 0.18s ease, outline-offset 0.22s cubic-bezier(0.23,1,0.32,1), transform 0.22s cubic-bezier(0.23,1,0.32,1);
        }
        .pg-stage > div { position: absolute; inset: 0; }
        .pg-clip { display: block; width: 100%; height: 100%; object-fit: cover; }
        .pg-center { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; padding: 16px; }
        /* These two are drawn at full size, then sized to the tile. */
        .pg-profile { flex: none; width: 320px; transform: scale(0.72); }
        .pg-profile [role="separator"] { display: none; }
        .pg-search { flex: none; width: 310px; transform: scale(0.74); }
        .pg-stage .c-deck { min-height: 0; }
        .pg-center.is-stack { flex-direction: column; gap: 12px; }
        .pg-link { position: absolute; inset: 0; border-radius: 12px; }
        .pg-cap { margin: 8px 0 0 -6px; font-size: 13px; line-height: 20px; color: var(--faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-left: 6px; }
        .pg-cap svg { display: inline-block; width: 13px; height: 13px; margin-left: 2px; vertical-align: -2px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
        /* Only the tiles that go somewhere answer the pointer. */
        @media (hover: hover) and (pointer: fine) {
          .pg-tile.is-link:hover .pg-stage { outline-color: var(--c); outline-offset: 3px; }
          .pg-tile.is-link:hover .c-chip { background: var(--c); color: #fff; }
        }
        .pg-link:focus-visible { outline: none; }
        .pg-tile:has(.pg-link:focus-visible) .pg-stage { outline-color: var(--c); outline-offset: 3px; }
        .pg-tile.is-link:active .pg-stage { transform: scale(0.98); transition-duration: 0.1s; }
        @media (max-width: 1100px) {
          .pg-half { display: flex; flex-direction: column; gap: 20px; }
          .pg-half:last-child > .pg-col:last-child, .pg-half:first-child > .pg-col:last-child { flex: 1; }
          .pg-half > .pg-col:first-child > :last-child { flex: none; }
        }
        @media (max-width: 640px) {
          .pg { display: flex; flex-direction: column; gap: 24px; }
          .pg-half, .pg-col { display: contents; }
          .pg-tile { order: var(--o); }
          .pg-col > :last-child { flex: none; }
          .pg-profile, .pg-search { transform: scale(0.9); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pg-stage { transition: none; }
          .pg-tile.is-link:active .pg-stage { transform: none; }
        }
      `}</style>
    </div>
  );
}
