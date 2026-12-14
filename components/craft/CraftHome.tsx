"use client";

import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { createPortal } from "react-dom";
import { useBentoOverlay } from "@/components/BentoOverlay";
import { MORPH_TRANSITION, morphLayoutId } from "@/components/MorphHero";
import { PhoneSceneSlot, SharedPhoneSceneHost } from "@/components/PhoneScene";
import LoopHero from "@/components/LoopHero";
import Footer from "@/components/Footer";
import { SideNav } from "@/components/hadley/side-nav";
import { SegmentedControl } from "@/components/hadley/segmented-control";
import {
  CharacterDemo,
  ProfileDemo,
  SearchDemo,
} from "@/components/craft/demos";
import { PosterDeck, Reveal, reducedMotion } from "@/components/craft/dither";
import Diorama from "@/components/craft/Diorama";
import TopDrawer from "@/components/craft/TopDrawer";
import { POSTS } from "@/content/posts";
import { formatDate } from "@/components/WritingPost";

const EMAIL = "nhadley0517@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/noah-hadley/";
const X_URL = "https://x.com/NoahUXUI";
const STILL_DEMO = "/tvos%20demo.mp4";

/** Pops of color, turned up. Each project owns one, used for its hover. */
const C = {
  green: "#00B85C",
  blue: "#1F6BFF",
  orange: "#FF5A1F",
  pink: "#FF2E93",
  yellow: "#FFB800",
  purple: "#7A45FF",
};

const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 16 16"
    className="size-4"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d={d} />
  </svg>
);

const NAV = [
  {
    label: "About",
    id: "about",
    icon: (
      <Icon d="M8 7.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 14.5c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" />
    ),
  },
  {
    label: "Work",
    id: "work",
    icon: (
      <Icon d="M2.5 4.5a1 1 0 0 1 1-1h3l1.5 1.5h4.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z" />
    ),
  },
  {
    label: "Experience",
    id: "experience",
    icon: <Icon d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" />,
  },
];

type View = "work" | "play" | "writing";
const VIEWS: { value: View; label: string }[] = [
  { value: "work", label: "Selected work" },
  { value: "play", label: "Playground" },
  { value: "writing", label: "Writing" },
];
/** The hero's top edge, which the side nav lines up with above the fold. */
const HERO_TOP = 96;
/** The nav card sits a little above the hero, so its first label lines up
 *  with the hero's first line instead of its edge with the text's top. */
const NAV_ALIGN = 14;
const NAV_TOP = 24;

type Item = {
  title: string;
  line: string;
  color: string;
  thumb: string;
  video?: boolean;
  slug?: string;
  href?: string;
};
type Role = {
  company: string;
  color: string;
  role: string;
  dates: string;
  blurb?: string;
  work?: Item[];
  soon?: boolean;
};

/** Newest first: where I am now at the top, then back in time. */
const ROLES: Role[] = [
  {
    company: "H&R Block",
    color: C.green,
    role: "UX Designer",
    dates: "Now",
    blurb:
      "Leading design on pages across hrblock.com, from kickoff to AEM handoff.",
    work: [
      {
        slug: "hr-block",
        title: "H&R Block",
        line: "How I work, who I work with, and four recent projects",
        thumb: "/craft/hrb-thumb.svg",
        color: C.green,
      },
    ],
  },
  {
    company: "Independent",
    color: C.blue,
    role: "Designing and building my own work",
    dates: "",
    work: [
      {
        slug: "no2",
        title: "No. 2",
        line: "A gut-health iOS app I designed, built, and shipped solo",
        thumb: "/no2-thumb.jpg",
        color: C.yellow,
      },
      {
        slug: "sales-dashboard",
        title: "Driveway Auto Spa",
        line: "A sales dashboard a detailing business runs on",
        thumb: "/dwautospademo.mp4",
        video: true,
        color: C.pink,
      },
      {
        slug: "cove",
        title: "Cove",
        line: "A CRM concept for field service businesses",
        thumb: "/dashboard-demo.mp4",
        video: true,
        color: C.purple,
      },
      {
        slug: "real",
        title: "Real",
        line: "A redesign I hand-coded and cold-messaged to the founder",
        thumb: "/real-thumb.jpg",
        color: C.orange,
      },
      {
        slug: "reason",
        title: "Reason",
        line: "A self-initiated rework of Reason's Activity panel",
        thumb: "/craft/more/reason.webp",
        color: "#E8862A",
      },
      {
        slug: "univo",
        title: "Univo",
        line: "Medical records in plain language",
        thumb: "/univo_thumb.png",
        color: C.purple,
      },
    ],
  },
  {
    company: "Canyon Creative",
    color: C.orange,
    role: "UX/UI Design Intern",
    dates: "Dec 2025 – Apr 2026",
    blurb: "A student-run agency serving national clients.",
    work: [
      {
        slug: "miah-families",
        title: "Miah Families",
        line: "A branded, donation-ready home for an Oregon nonprofit",
        thumb: "/miah-hero.png",
        color: C.orange,
      },
      {
        slug: "actively-ai",
        title: "Actively AI",
        line: "Solution pages for an AI revenue platform's launch",
        thumb: "/actively-hero.png",
        color: C.pink,
      },
    ],
  },
  {
    company: "Grand Canyon Education",
    color: C.purple,
    role: "UX Design Student Worker",
    dates: "Oct 2024 – Apr 2026",
    blurb:
      "Designed for a student platform used by tens of thousands of learners.",
    work: [
      {
        slug: "writing-process",
        title: "Writing Process",
        line: "A wall of text, rebuilt as an 8-stage guided tool",
        thumb: "/wp_thumb.png",
        color: C.purple,
      },
    ],
  },
];

/** How the four work tiles are laid out. "rows" gives H&R Block and No. 2 a
 *  full-width row each, media beside words, with Driveway and the More work
 *  deck as a smaller pair under them. "grid" is the earlier even 2 x 2.
 *  Switching back is this one word. */
const WORK_LAYOUT = "bleed" as "bleed" | "rows" | "grid";
const ROWS = WORK_LAYOUT === "rows";
/** "bleed": four cards with the words on top and a slice of the real product
 *  running off the bottom edge. Rows split 7/5 then 5/7. */
const BLEED = WORK_LAYOUT === "bleed";
/** Each tile's place in the rows; ignored in the plain grid. */
const AREA = BLEED
  ? { hrb: "b-hrb", no2: "b-no2", dw: "b-dw", more: "b-more" }
  : ROWS
    ? {
        hrb: "r-feature",
        no2: "r-feature is-flip",
        dw: "r-half",
        more: "r-half",
      }
    : { hrb: "", no2: "", dw: "", more: "" };

/** Case studies with no hero image for a thumbnail to fly into. */
const NO_MORPH = new Set(["hr-block"]);

const colorVar = (color: string) => ({ "--c": color }) as CSSProperties;

/** One piece of work. `span` is out of six columns. */
function Tile({
  span,
  title,
  meta,
  color,
  children,
}: {
  span: 2 | 3 | 4 | 6;
  title: string;
  meta: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <figure className={`c-tile c-span-${span}`} style={colorVar(color)}>
      <div className="c-tile-body">
        <Reveal>{children}</Reveal>
      </div>
      <figcaption>
        <span className="c-chip">{title}</span> {meta}
      </figcaption>
    </figure>
  );
}

/** A case study: the product work, so it gets the room and says what it
 *  was and what came of it, and the media opens the full story. */
function CaseTile({
  slug,
  title,
  kind,
  line,
  short,
  color,
  logo,
  area = "",
  onOpen,
  register,
  children,
}: {
  slug: string;
  title: string;
  kind: string;
  line: string;
  /** A shorter line for phones, where the card shows it in two lines. */
  short?: string;
  color: string;
  /** A small mark before the name, for work done under a brand. */
  logo?: ReactNode;
  area?: string;
  onOpen: (slug: string) => void;
  register: (slug: string, el: HTMLDivElement | null) => void;
  children: ReactNode;
}) {
  return (
    <article
      className={`c-tile c-case-tile c-span-3 ${area}`}
      style={colorVar(color)}
      data-note={line}
      data-title={title}
      onClick={(e) => {
        // Anywhere on the card opens it, not just the picture and the name,
        // so the note never points at a dead spot.
        if (!(e.target as HTMLElement).closest("button, a")) onOpen(slug);
      }}
    >
      <div className="c-tile-body">
        <Reveal>
          <CaseThumb
            slug={slug}
            title={title}
            onOpen={onOpen}
            register={register}
          >
            {children}
          </CaseThumb>
        </Reveal>
      </div>
      <button
        type="button"
        className="c-case-copy"
        onClick={() => onOpen(slug)}
      >
        <>
            <span className="c-case-head">
              {logo}
              <span className="c-chip">{title}</span>
              <span className="c-kind">{kind}</span>
              <span className="c-go" aria-hidden>
                <svg viewBox="0 0 16 16">
                  <path d="M5 11 11 5M6 5h5v5" />
                </svg>
              </span>
            </span>
            <span className="c-case-line">
              {short ? (
                <>
                  <span className="c-line-full">{line}</span>
                  <span className="c-line-short">{short}</span>
                </>
              ) : (
                line
              )}
            </span>
            <span className="c-read">
              Read the case study <span aria-hidden>→</span>
            </span>
        </>
      </button>
    </article>
  );
}

/** The cards stay quiet: just the work and its name. Pointing at one brings
 *  up its line in a small note that trails the cursor, the way the old
 *  archive's thumbnails did. Each card carries its note in data-note, so the
 *  More work card's note follows whichever project is on top. Touch screens
 *  have no hover, so there the line shows on the card instead (CSS). */
function CardNotes({ className, children }: { className: string; children: ReactNode }) {
  const [note, setNote] = useState<{ text: string; title: string; color: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  // The note sits right on the pointer, set straight from each move with no
  // spring, so it never trails behind. Motion values skip React renders.
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  // Scrolling moves cards under a still pointer, so the note goes until the
  // pointer really moves again.
  useEffect(() => {
    if (!note) return;
    const hide = () => setNote(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, [note]);

  const read = (t: EventTarget | null) => {
    const el = t as HTMLElement | null;
    // The carousel's own controls say what they do; no note over them.
    if (!el || el.closest(".c-more-arrow, .c-more-bars, .c-more-all, .c-more-list, .c-more-controls")) return null;
    const card = el.closest<HTMLElement>("[data-note]");
    return card ? { text: card.dataset.note ?? "", title: card.dataset.title ?? "", color: card.style.getPropertyValue("--c") } : null;
  };

  return (
    <div
      className={className}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const next = read(e.target);
        x.set(e.clientX);
        y.set(e.clientY);
        if (next?.text !== note?.text) setNote(next);
      }}
      onPointerLeave={() => setNote(null)}
      onPointerDown={() => setNote(null)}
    >
      {children}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {note && (
              <motion.div
                className="c-note"
                aria-hidden
                style={{ x, y }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.1 } }}
                transition={{ duration: 0.16, ease: MORE_EASE }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={note.text}
                    className="c-note-in"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                  >
                    <span className="c-note-title">
                      <span className="c-note-dot" style={{ background: note.color }} />
                      {note.title}
                    </span>
                    <span className="c-note-text">{note.text}</span>
                  </motion.span>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}

/** The rest of the work, after the three main case studies. */
/** `contain` shows a thumbnail whole on the white card instead of cropping
 *  it, for the ones whose shape is far from the card's. `href` is for work
 *  that lives on its own page rather than in an overlay. */
/** `label` says whether it was made for someone or on my own. */
const MORE: {
  slug: string;
  title: string;
  kind: string;
  label: "Client work" | "Concept";
  line: string;
  thumb: string;
  video?: boolean;
  contain?: boolean;
  href?: string;
  color: string;
}[] = [
  {
    slug: "cove",
    label: "Concept",
    title: "Cove",
    kind: "Field service CRM",
    line: "A CRM concept for field service businesses.",
    thumb: "/dashboard-demo.mp4",
    video: true,
    color: C.purple,
  },
  {
    slug: "reason",
    label: "Concept",
    title: "Reason",
    kind: "AI workspace",
    line: "A rework of Reason's Activity panel.",
    thumb: "/craft/more/reason.webp",
    color: "#E8862A",
  },
  {
    slug: "real",
    label: "Concept",
    title: "Real",
    kind: "Redesign",
    line: "Hand-coded and cold-messaged to the founder.",
    thumb: "/craft/more/real.webp",
    contain: true,
    color: C.orange,
  },
  {
    slug: "miah-families",
    label: "Client work",
    title: "Miah Families",
    kind: "Nonprofit site",
    line: "A donation-ready home for an Oregon nonprofit.",
    thumb: "/craft/more/miah.webp",
    color: C.orange,
  },
  {
    slug: "actively-ai",
    label: "Client work",
    title: "Actively AI",
    kind: "Launch pages",
    line: "Solution pages for an AI revenue platform.",
    thumb: "/craft/more/actively.webp",
    color: C.pink,
  },
  {
    slug: "writing-process",
    label: "Client work",
    title: "Writing Process",
    kind: "Guided tool",
    line: "A wall of text, rebuilt as an 8-stage guided tool.",
    thumb: "/craft/more/writing-process.webp",
    color: C.purple,
  },
  {
    slug: "univo",
    label: "Concept",
    title: "Univo",
    kind: "Health records",
    line: "Medical records in plain language.",
    thumb: "/craft/more/univo.webp",
    contain: true,
    color: C.purple,
  },
];
/** How long each project sits on top of the deck. */
const MORE_HOLD = 3600;

/** The fourth tile: a deck that deals through the rest of the work, so it's
 *  a glance away instead of down in the experience list. It holds still
 *  under the pointer, with keyboard focus, off screen, and for reduced
 *  motion; the bars under it jump straight to a project. */
const MORE_EASE = [0.23, 1, 0.32, 1] as const;
const STEP_Y = 9;
const STEP_S = 0.05;

/** Every card stays mounted and moves to a slot by its distance from the
 *  current one: 0 to 2 are the visible stack, the one just before the current
 *  card has dropped out toward you, the rest wait hidden behind. Going forward
 *  or back is then the same animation played either way, with no mount/unmount
 *  races when someone clicks fast. */
function slot(d: number, n: number) {
  if (d <= 2)
    return {
      z: 3 - d,
      to: { opacity: 1, y: -d * STEP_Y, scale: 1 - d * STEP_S },
    };
  if (d === n - 1) return { z: 4, to: { opacity: 0, y: 24, scale: 1.02 } };
  return { z: 0, to: { opacity: 0, y: -3 * STEP_Y, scale: 1 - 3 * STEP_S } };
}

function MoreTile({
  onOpen,
  overlayOpen,
  area = "",
  listOpen,
  onToggleList,
}: {
  onOpen: (slug: string) => void;
  overlayOpen: boolean;
  area?: string;
  listOpen: boolean;
  onToggleList: () => void;
}) {
  const [[i], setStep] = useState<[number, number]>([0, 1]);
  const [held, setHeld] = useState(false);
  const [away, setAway] = useState(false);
  const [still, setStill] = useState(false);
  // Once someone steps through by hand, the deck stops moving on its own.
  const [manual, setManual] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const n = MORE.length;
  const cur = MORE[i];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reducedMotion());
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paused = held || away || still || manual || overlayOpen;
  const go = (to: number, d: number) => setStep([(to + n) % n, d]);
  const auto = () => go(i + 1, 1);
  const step = (d: number) => {
    setManual(true);
    go(i + d, d);
  };
  const jump = (j: number) => {
    if (j === i) return;
    setManual(true);
    const fwd = j === (i + 1) % n;
    const back = j === (i - 1 + n) % n;
    go(j, fwd ? 1 : back ? -1 : 0);
  };
  const open = (p: (typeof MORE)[number]) =>
    p.href ? window.location.assign(p.href) : onOpen(p.slug);
  // Touch: a sideways swipe on the deck steps through it. Up and down is
  // left to the page, so scrolling past the card still works. The tap that
  // ends a swipe doesn't open the project.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
    swiped.current = false;
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const from = touch.current;
    touch.current = null;
    if (!from) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - from.x;
    const dy = t.clientY - from.y;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swiped.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };
  const openUnlessSwiped = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    open(cur);
  };
  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  return (
    <article
      ref={ref}
      className={`c-tile c-case-tile c-more c-span-3 ${area}`}
      style={colorVar(cur.color)}
      data-note={cur.line}
      data-title={cur.title}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("button, a, .c-more-controls")) openUnlessSwiped();
      }}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
      onKeyDown={onKey}
    >
      <div className="c-tile-body">
        <Reveal>
          <div className="c-more-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={cur.slug}
                className="c-more-tag"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.2, ease: MORE_EASE }}
              >
                <b>{cur.title}</b> {cur.label}
              </motion.span>
            </AnimatePresence>
            <button
              type="button"
              className="c-more-hit"
              onClick={openUnlessSwiped}
              aria-label={`Open ${cur.title}, ${cur.kind}. ${cur.line}`}
            />
            {MORE.map((p, j) => {
              const d = (j - i + n) % n;
              const { z, to } = slot(d, n);
              return (
                <motion.span
                  key={p.slug}
                  className={`c-more-card${p.contain ? " is-contain" : ""}${d === 0 ? " is-front" : ""}`}
                  aria-hidden
                  style={{ zIndex: z }}
                  initial={false}
                  animate={
                    still
                      ? {
                          ...slot(d, n).to,
                          y: to.opacity ? to.y : 0,
                          scale: to.opacity ? to.scale : 1,
                        }
                      : to
                  }
                  transition={{
                    duration: still ? 0.16 : d === n - 1 ? 0.22 : 0.28,
                    ease: MORE_EASE,
                  }}
                >
                  {p.video ? (
                    <video disablePictureInPicture
                      src={p.thumb}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.thumb}
                      alt=""
                      loading={d <= 2 ? "eager" : "lazy"}
                    />
                  )}
                </motion.span>
              );
            })}
            <button
              type="button"
              className="c-more-arrow is-prev"
              onClick={() => step(-1)}
              aria-label="Previous project"
            >
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </button>
            <button
              type="button"
              className="c-more-arrow is-next"
              onClick={() => step(1)}
              aria-label="Next project"
            >
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
            <div className="c-more-bars" role="group" aria-label="More work">
              {MORE.map((p, j) => (
                <button
                  key={p.slug}
                  type="button"
                  className={
                    j === i
                      ? `is-on${paused ? " is-held" : ""}${manual || still ? " is-static" : ""}`
                      : j < i
                        ? "is-done"
                        : ""
                  }
                  aria-label={p.title}
                  aria-current={j === i}
                  onClick={() => jump(j)}
                >
                  <span
                    key={j === i ? `run-${i}` : "idle"}
                    style={{
                      animationDuration: `${MORE_HOLD}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={j === i ? auto : undefined}
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      {/* Phones: the arrows leave the deck for a row of their own under it,
          big enough for a thumb. Hidden on larger screens. */}
      <div className="c-more-controls">
        <button type="button" className="c-more-ctl" onClick={() => step(-1)} aria-label="Previous project">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M10 3.5 5.5 8l4.5 4.5" />
          </svg>
        </button>
        <span className="c-more-count" aria-live="polite">
          {i + 1} / {n}
        </span>
        <button type="button" className="c-more-ctl" onClick={() => step(1)} aria-label="Next project">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </button>
      </div>
      <div className="c-case-copy c-more-copy">
        {/* The card names the group, not whichever project is on top: these
            are smaller pieces next to the three case studies. */}
        <span className="c-case-head c-more-head">
          <span className="c-chip">More work</span>
          <span className="c-kind">Smaller projects · {n}</span>
        </span>
        <button
          type="button"
          className="c-more-all"
          onClick={onToggleList}
          aria-expanded={listOpen}
          aria-controls="more-list"
        >
          {listOpen ? "Hide list" : `See all ${n}`}
        </button>
      </div>
    </article>
  );
}

/** Every other project as plain rows, for anyone who'd rather scan than
 *  click through the deck. */
function MoreList({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <motion.ul
      id="more-list"
      className="c-more-list"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: MORE_EASE }}
    >
      {MORE.map((p) => (
        <li key={p.slug} style={colorVar(p.color)}>
          <button
            type="button"
            onClick={() =>
              p.href ? window.location.assign(p.href) : onOpen(p.slug)
            }
          >
            <span className="c-more-list-name">
              <span className="c-chip">{p.title}</span>
            </span>
            <span className="c-more-list-line">{p.line}</span>
            <span className="c-more-list-meta">
              <span className="c-kind">{p.kind}</span>
              <span
                className={`c-label is-${p.label === "Concept" ? "concept" : "client"}`}
              >
                {p.label}
              </span>
            </span>
            <span className="c-more-list-go" aria-hidden>
              →
            </span>
          </button>
        </li>
      ))}
    </motion.ul>
  );
}

/** A case study thumbnail. Shares a layoutId with the case study's landing
 *  pad, so the media flies into the overlay. */
function CaseThumb({
  slug,
  title,
  onOpen,
  register,
  children,
}: {
  slug: string;
  title: string;
  onOpen: (slug: string) => void;
  register: (slug: string, el: HTMLDivElement | null) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="c-case"
      onClick={() => onOpen(slug)}
      aria-label={`Open ${title}`}
    >
      <motion.div
        ref={(el) => register(slug, el)}
        layoutId={morphLayoutId(slug)}
        transition={MORPH_TRANSITION}
        className="c-case-media"
        data-sw-thumb={slug}
        style={{ borderRadius: 6 }}
      >
        {children}
      </motion.div>
    </button>
  );
}

const SOCIAL = [
  {
    label: "X",
    href: X_URL,
    path: "M9.47 6.77 15.3 0h-1.38L8.85 5.88 4.8 0H.13l6.12 8.9L.13 16h1.38l5.35-6.22L11.14 16h4.67L9.47 6.77Zm-1.9 2.2-.62-.88L2.01 1.04h2.13l3.98 5.69.62.88 5.17 7.4h-2.13L7.57 8.97Z",
  },
  {
    label: "LinkedIn",
    href: LINKEDIN,
    path: "M13.63 13.63h-2.37V9.92c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.77H6.22V6h2.28v1.04h.03c.32-.6 1.09-1.24 2.25-1.24 2.4 0 2.85 1.58 2.85 3.64v4.19ZM3.54 4.96a1.37 1.37 0 1 1 0-2.75 1.37 1.37 0 0 1 0 2.75Zm1.19 8.67H2.36V6h2.37v7.63ZM14.82 0H1.18C.53 0 0 .52 0 1.15v13.7C0 15.48.53 16 1.18 16h13.64c.65 0 1.18-.52 1.18-1.15V1.15C16 .52 15.47 0 14.82 0Z",
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    path: "M1.5 2.5h13A1.5 1.5 0 0 1 16 4v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 12V4a1.5 1.5 0 0 1 1.5-1.5Zm.4 1.6L8 8.3l6.1-4.2H1.9Z",
  },
];

/** The experience line draws itself as you scroll. Each role lights up, dot
 *  first, then its color, the moment the line reaches it. */
function Timeline({ onOpen }: { onOpen: (slug: string) => void }) {
  const list = useRef<HTMLOListElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 72%", "end 72%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const el = list.current;
    if (!el) return;
    const h = el.offsetHeight;
    setLit(
      items.current.filter((li) => li && li.offsetTop / h <= p + 0.001).length,
    );
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (reducedMotion()) setLit(ROLES.length);
  }, []);

  return (
    <ol ref={list} className="c-timeline">
      <motion.span
        className="c-line"
        style={{ scaleY: scrollYProgress }}
        aria-hidden
      />
      {ROLES.map((r, i) => {
        const on = i < lit;
        return (
          <li
            key={r.company}
            ref={(el) => {
              items.current[i] = el;
            }}
            className={on ? "is-on" : ""}
            style={colorVar(r.color)}
          >
            <motion.span
              className="c-dot"
              animate={
                on
                  ? { scale: [0.4, 1.5, 1], backgroundColor: r.color }
                  : { scale: 0.6, backgroundColor: "#CFD1D6" }
              }
              transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            />
            <div className="c-role">
              <h3>{r.company}</h3>
              {r.dates && <time>{r.dates}</time>}
            </div>
            <div className="c-role-body">
              <p className="c-role-title">{r.role}</p>
              {r.blurb && <p className="c-blurb">{r.blurb}</p>}
              {r.soon && (
                <div className="c-soon" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
              )}
              {r.work && (
                <div className="c-items">
                  {r.work.map((w) => {
                    const inner = (
                      <>
                        <span className="c-item-thumb">
                          {w.video ? (
                            <video disablePictureInPicture
                              src={`${w.thumb}#t=1`}
                              muted
                              playsInline
                              preload="metadata"
                            />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={w.thumb} alt="" />
                          )}
                        </span>
                        <span className="c-item-text">
                          <strong>{w.title}</strong>
                          {w.line}
                        </span>
                      </>
                    );
                    return w.href ? (
                      <a
                        key={w.title}
                        className="c-item"
                        href={w.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={colorVar(w.color)}
                      >
                        {inner}
                      </a>
                    ) : (
                      <button
                        key={w.title}
                        type="button"
                        className="c-item"
                        onClick={() => onOpen(w.slug!)}
                        style={colorVar(w.color)}
                      >
                        {inner}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function CraftHome() {
  const { openSlug, isOpen: overlayOpen } = useBentoOverlay();
  const [section, setSection] = useState("about");
  const [view, setView] = useState<View>("work");
  const [moreList, setMoreList] = useState(false);
  const nav = useRef<HTMLDivElement>(null);
  const [, bumpLaunch] = useReducer((n: number) => n + 1, 0);
  const thumbs = useRef(new Map<string, HTMLDivElement>());

  const register = (slug: string, el: HTMLDivElement | null) => {
    if (el) thumbs.current.set(slug, el);
    else thumbs.current.delete(slug);
  };

  const openProject = (slug: string) => {
    // Only fly a thumbnail that's on screen; one scrolled away would come in
    // from off the edge. The re-render is what makes Framer snapshot it.
    const r = thumbs.current.get(slug)?.getBoundingClientRect();
    const visible = !!r && r.bottom > 0 && r.top < window.innerHeight;
    bumpLaunch();
    // H&R Block's page opens on a small logo eyebrow, not a hero for the
    // thumbnail to land on, so it opens normally. Reduced motion skips the
    // flight entirely: it's all spatial travel.
    openSlug(slug, {
      morph: visible && !NO_MORPH.has(slug) && !reducedMotion(),
    });
  };

  // Above the fold the nav's top edge sits level with the hero; as the page
  // scrolls it rides up with it, then holds in the corner.
  useEffect(() => {
    const place = () => {
      if (nav.current)
        nav.current.style.top = `${Math.max(NAV_TOP, HERO_TOP - NAV_ALIGN - window.scrollY)}px`;
      // One source of truth for the active section: the last one whose top
      // has passed 40% down the screen, or About at the very top. (A section
      // observer used to fight this and could report Work late at the top.)
      const line = window.innerHeight * 0.4;
      let current = "about";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (n.id !== "about" && el && el.getBoundingClientRect().top <= line)
          current = n.id;
      }
      if (window.scrollY < 8) current = "about";
      setSection(current);
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, []);

  // A link straight to the playground (#playground) opens on it.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.location.hash === "#playground") setView("play");
    if (window.location.hash === "#writing") setView("writing");
  }, []);

  const showView = (next: View) => {
    setView(next);
    history.replaceState(
      null,
      "",
      next === "play"
        ? "#playground"
        : next === "writing"
          ? "#writing"
          : window.location.pathname + window.location.search,
    );
  };

  const active = NAV.find((n) => n.id === section)!.label;

  // The nav only moves around the page; which view of the work is showing
  // is the pill's job alone.
  const go = (label: string) => {
    const id = NAV.find((n) => n.label === label)!.id;
    if (id === "about") window.scrollTo({ top: 0, behavior: "smooth" });
    else
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="craft">
      <div ref={nav} className="c-nav" style={{ top: HERO_TOP - NAV_ALIGN }}>
        <SideNav
          title="Noah Hadley"
          items={NAV}
          active={active}
          onNavigate={go}
          radius={12}
        />
      </div>
      <TopDrawer
        className={overlayOpen ? "c-drawer is-hidden" : "c-drawer"}
        items={NAV}
        active={active}
        onNavigate={go}
        footer={
          <>
            <p className="c-drawer-note">Product designer in Reno, NV</p>
            <div className="c-drawer-links">
              {SOCIAL.map((x) => (
                <a
                  key={x.label}
                  href={x.href}
                  target={x.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path d={x.path} fillRule="evenodd" />
                  </svg>
                  {x.label}
                </a>
              ))}
            </div>
          </>
        }
      />
      <nav className="c-bar" aria-label="Sections">
        <strong>Noah Hadley</strong>
        <span>
          {NAV.map((n) => (
            <button key={n.label} type="button" onClick={() => go(n.label)}>
              {n.label}
            </button>
          ))}
        </span>
      </nav>

      <main className="c-main">
        <header id="about" className="c-intro">
          <h1>
            Hi, I&apos;m Noah
            <span>a product designer in Reno, NV</span>
          </h1>
          <p>
            Right now I&apos;m designing for{" "}
            <button
              type="button"
              className="c-hl"
              style={colorVar(C.green)}
              onClick={() => openProject("hr-block")}
            >
              H&amp;R Block
            </button>
            . I care about how things feel to use, not just how they look, and I
            design end to end across web and mobile.
          </p>
          <p>
            Outside of work I build what I design.{" "}
            <button
              type="button"
              className="c-hl"
              style={colorVar(C.yellow)}
              onClick={() => openProject("no2")}
            >
              No. 2
            </button>{" "}
            is a gut-health app I designed, coded, and put on the App Store on
            my own, backend included. It&apos;s live, and since launch I&apos;ve
            rebuilt onboarding and redesigned every screen around how people
            actually use it.
          </p>
          <div className="c-social">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d={s.path} fillRule="evenodd" />
                </svg>
              </a>
            ))}
          </div>
        </header>

        {/* The landscape pairs with the intro. The box runs a little taller
            than the default so the island's base never gets cropped. */}
        <div className="c-band">
          <Diorama height={340} />
        </div>

        {/* One place for the work, two ways to look at it: the case studies
            someone hiring would open, and the playground of things made for
            their own sake. Switching swaps the grid in place, so the
            playground is one click away instead of a long scroll down. */}
        <section id="work" className="c-section is-first" aria-label="Work">
          <div className="c-head">
            <div className={`c-switch is-${view}`}>
              <SegmentedControl
                options={VIEWS}
                value={view}
                onValueChange={showView}
                radius={10}
              />
            </div>
            <p>
              {view === "work"
                ? "Case studies"
                : view === "play"
                  ? "Interfaces, components, and experiments, made because I wanted to"
                  : "Thoughts on design, work, and figuring it out"}
            </p>
          </div>
          {/* A quick swap: the old view is gone in 80ms and the new one
              settles in 180ms, so the switch answers the click right away. A
              2px blur blends the two states instead of a hard cut. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
              }}
              exit={{
                opacity: 0,
                filter: "blur(2px)",
                transition: { duration: 0.08, ease: [0.23, 1, 0.32, 1] },
              }}
            >
              {view === "work" ? (
                <CardNotes
                  className={
                    BLEED ? "c-grid c-bleed" : ROWS ? "c-grid c-rows" : "c-grid"
                  }
                >
                  <CaseTile
                    area={AREA.hrb}
                    slug="hr-block"
                    title="H&R Block"
                    // eslint-disable-next-line @next/next/no-img-element
                    logo={<img className="c-logo" src="/hrb/hrb-logo.png" alt="" />}
                    kind="UX design · Now"
                    short="I design the pages where people decide whether to file with H&R Block."
                    line="hrblock.com is where people decide whether to file with H&R Block. I design those pages, from the kickoff brief to a locked file in AEM. Four are live, more are locked."
                    color={C.green}
                    onOpen={openProject}
                    register={register}
                  >
                    {BLEED ? (
                      <span className="c-walk">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/hrb/hrb-austin-walk.webp" alt="" />
                      </span>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className="c-hrb"
                        src="/craft/hrb-thumb.svg"
                        alt=""
                      />
                    )}
                  </CaseTile>
                  <CaseTile
                    area={AREA.no2}
                    slug="no2"
                    title="No. 2"
                    kind="iOS app · 2026"
                    short="A gut-health app I designed, built, and shipped on my own."
                    line="Nobody tracks their gut until something feels off. I designed, built, and shipped an app for it on my own. Live on the App Store since March 2026."
                    color={C.yellow}
                    onOpen={openProject}
                    register={register}
                  >
                    <SharedPhoneSceneHost />
                    <PhoneSceneSlot />
                  </CaseTile>
                  <CaseTile
                    area={AREA.dw}
                    slug="sales-dashboard"
                    title="Driveway Auto Spa"
                    kind="Sales dashboard · Live"
                   
                    line="Designed, built, and shipped solo in three days. A real detailing business runs on it today."
                    color={C.pink}
                    onOpen={openProject}
                    register={register}
                  >
{BLEED ? (
                      <span className="c-dw-fit">
                        <video disablePictureInPicture src="/dwautospademo.mp4" autoPlay muted loop playsInline />
                      </span>
                    ) : (
                      <video disablePictureInPicture src="/dwautospademo.mp4" autoPlay muted loop playsInline />
                    )}
                  </CaseTile>
                  <MoreTile
                    area={AREA.more}
                    onOpen={openProject}
                    overlayOpen={overlayOpen}
                    listOpen={moreList}
                    onToggleList={() => setMoreList((v) => !v)}
                  />
                  {moreList && <MoreList onOpen={openProject} />}
                </CardNotes>
              ) : view === "writing" ? (
                <ol className="c-posts">
                  {POSTS.map((p) => (
                    <li key={p.slug}>
                      <button
                        type="button"
                        className="c-post"
                        style={colorVar(C.orange)}
                        onClick={() => openSlug(`writing/${p.slug}`)}
                      >
                        <span className="c-post-main">
                          <span className="c-chip">{p.title}</span>
                          <span className="c-post-blurb">{p.blurb}</span>
                        </span>
                        <span className="c-post-meta">
                          {formatDate(p.date)} · {p.readingTime}
                          <span className="c-post-read" aria-hidden>
                            Read →
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="c-grid">
                  <Tile
                    span={2}
                    title="Character Limit"
                    meta="40 characters, try it"
                    color={C.orange}
                  >
                    <div className="c-plinth">
                      <CharacterDemo />
                    </div>
                  </Tile>
                  <Tile
                    span={4}
                    title="Loop"
                    meta="Pixel art that plays as music, try it"
                    color={C.pink}
                  >
                    <div className="c-plinth is-loop">
                      <LoopHero />
                    </div>
                  </Tile>
                  <Tile
                    span={4}
                    title="Profile Card"
                    meta="Phone to desktop, drag the edge"
                    color={C.purple}
                  >
                    <div className="c-plinth is-wide">
                      <div className="c-shrink">
                        <ProfileDemo />
                      </div>
                    </div>
                  </Tile>
                  <Tile
                    span={2}
                    title="Posters"
                    meta="Made outside any brief"
                    color={C.yellow}
                  >
                    <div className="c-plinth is-deck">
                      <PosterDeck />
                    </div>
                  </Tile>
                  <Tile
                    span={4}
                    title="Still"
                    meta="Concept TV interface"
                    color={C.orange}
                  >
                    <div className="c-still">
                      <video disablePictureInPicture
                        src={STILL_DEMO}
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster="/craft/still-1.jpg"
                      />
                    </div>
                  </Tile>
                  <Tile
                    span={2}
                    title="Search Bar"
                    meta="Type to filter"
                    color={C.blue}
                  >
                    <div className="c-plinth">
                      <SearchDemo />
                    </div>
                  </Tile>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        <section id="experience" className="c-section">
          <div className="c-head">
            <h2>Experience</h2>
          </div>
          <Timeline onOpen={openProject} />
        </section>
      </main>
      <Footer />

      <style>{`
        .craft {
          --ink: #13181B;
          --muted: #6B7280;
          --faint: #A8ABB2;
          --hair: rgba(19,24,27,0.08);
          min-height: 100vh;
          background: #f4f4f5;
          color: var(--ink);
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-weight: 400;
        }
        .c-nav { position: fixed; left: 24px; z-index: 50; }
        .c-bar { display: none; }
        /* Centered on the page itself, with the same clearance on both sides
           as the nav takes on the left. */
        .c-main {
          width: min(1080px, 100% - 560px);
          margin: 0 auto;
          padding: 96px 0 120px;
        }

        .c-intro { max-width: 560px; font-size: 16px; line-height: 1.6; color: var(--muted); }
        .c-intro h1 { margin: 0 0 20px; font: inherit; color: var(--ink); }
        .c-intro h1 span { display: block; color: var(--faint); }
        .c-intro p { margin: 0 0 16px; }
        /* A colored word that turns into a solid label on hover. */
        .c-hl {
          font: inherit;
          color: var(--c);
          padding: 0 3px;
          margin: 0 -3px;
          border: 0;
          border-radius: 3px;
          background: transparent;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 0.18s ease, color 0.18s ease;
        }
        span.c-hl { cursor: default; }
        @media (hover: hover) and (pointer: fine) { .c-hl:hover { background: var(--c); color: #fff; } }
        .c-social { display: flex; gap: 14px; margin-top: 20px; }
        .c-social a { display: grid; place-items: center; width: 28px; height: 28px; margin: -6px; color: #3F454B; transition: color 0.15s ease, transform 0.2s cubic-bezier(0.34,1.56,0.64,1); }
        @media (hover: hover) and (pointer: fine) { .c-social a:hover { color: var(--ink); transform: translateY(-2px); } }
        .c-social svg { width: 16px; height: 16px; fill: currentColor; }
        .c-band { margin: 40px 0 0; }

        .c-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 36px 16px;
        }
        .c-tile { margin: 0; min-width: 0; display: flex; flex-direction: column; }
        .c-span-2 { grid-column: span 2; }
        .c-span-3 { grid-column: span 3; }
        .c-span-4 { grid-column: span 4; }
        .c-span-6 { grid-column: span 6; }
        .c-tile-body {
          outline: 2px solid transparent;
          outline-offset: 0;
          flex: 1;
          min-height: 0;
          border-radius: 6px;
          overflow: hidden;
          transition: outline-color 0.18s ease, outline-offset 0.22s cubic-bezier(0.23,1,0.32,1), transform 0.22s cubic-bezier(0.23,1,0.32,1);
        }
        /* A crisp ring in the project's color, set off from the edge, not
           a glow: it says "this one" without blurring the work. Hover only
           where there is a real pointer, so a tap on a phone never sticks. */
        @media (hover: hover) and (pointer: fine) {
          .c-tile:hover .c-tile-body {
            transform: translateY(-2px);
            outline-color: var(--c);
            outline-offset: 4px;
          }
        }
        /* A press gives a little under the pointer. */
        .c-case-tile:active .c-tile-body { transform: scale(0.985); transition-duration: 0.1s; }
        .c-tile figcaption { margin-top: 12px; font-size: 13px; color: var(--faint); }
        .c-chip {
          display: inline-block;
          padding: 1px 6px;
          margin-left: -6px;
          border-radius: 3px;
          color: var(--ink);
          transition: background-color 0.18s ease, color 0.18s ease;
        }
        @media (hover: hover) and (pointer: fine) { .c-tile:hover .c-chip { background: var(--c); color: #fff; } }

        .c-case { display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; cursor: pointer; }
        .c-case-media { width: 100%; height: 100%; aspect-ratio: 16 / 9; overflow: hidden; background: #E9E9EC; }
        .c-case-media > video { display: block; width: 100%; height: 100%; object-fit: cover; }

        .c-hrb { display: block; width: 100%; height: 100%; object-fit: cover; background: #fff; }
        .c-still { height: 100%; aspect-ratio: 16 / 9; background: #000; }
        .c-still video { display: block; width: 100%; height: 100%; object-fit: cover; }

        .c-plinth {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 280px;
          padding: 20px;
          background: #EBEBED;
        }
        .c-plinth.is-wide { min-height: 400px; overflow: hidden; }
        /* The card's desktop layout is wider than this tile, so it runs a
           little smaller here instead of clipping. */
        .c-shrink { width: 100%; transform: scale(0.84); }
        .c-plinth.is-loop { display: block; min-height: 0; }
        .c-plinth.is-deck { padding: 0; }

        .c-deck { display: flex; flex-direction: column; width: 100%; height: 100%; min-height: 380px; }
        .c-deck canvas { flex: 1; min-height: 0; width: 100%; }
        .c-deck-picks {
          display: flex;
          justify-content: center;
          padding: 4px 0 10px;
          gap: 2px;
          font-family: var(--font-geist-mono), monospace;
          font-size: 11px;
        }
        .c-deck-picks button { padding: 4px 5px; border: 0; border-radius: 3px; background: none; color: var(--faint); cursor: pointer; }
        @media (hover: hover) and (pointer: fine) { .c-deck-picks button:hover { color: var(--ink); } }
        .c-deck-picks button.is-on { background: ${C.yellow}; color: var(--ink); }

        .c-section { margin-top: 112px; scroll-margin-top: 32px; }
        .c-section.is-first { margin-top: 56px; }
        .c-head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin: 0 0 24px; }
        .c-head h2 { margin: 0; font-size: 16px; font-weight: 400; color: var(--ink); }
        /* The selected half of the switch takes its view's color. */
        .c-switch [role="radio"] > span:first-child:not(:last-child) { transition: background-color 0.25s ease; }
        .c-switch.is-work [role="radio"] > span:first-child:not(:last-child) { background: ${C.blue}; }
        .c-switch.is-play [role="radio"] > span:first-child:not(:last-child) { background: ${C.pink}; }
        .c-switch.is-writing [role="radio"] > span:first-child:not(:last-child) { background: ${C.orange}; }

        /* Writing: a plain list, a hairline between posts. */
        .c-posts { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--hair); }
        .c-posts li { border-bottom: 1px solid var(--hair); }
        .c-post {
          display: flex; align-items: baseline; justify-content: space-between; gap: 24px;
          width: 100%; padding: 22px 0; border: 0; background: none; font: inherit; text-align: left; cursor: pointer;
          transition: transform 0.1s ease;
        }
        .c-post:active { transform: scale(0.99); }
        .c-post-main { display: grid; gap: 6px; min-width: 0; }
        .c-post .c-chip { justify-self: start; font-size: 16px; font-weight: 500; }
        .c-post-blurb { font-size: 14px; line-height: 1.55; color: var(--muted); }
        .c-post-meta { flex: none; display: grid; justify-items: end; gap: 6px; font-family: var(--font-geist-mono), monospace; font-size: 11.5px; color: var(--faint); }
        .c-post-read { font-family: var(--font-geist-sans), sans-serif; font-size: 13px; color: var(--c); opacity: 0; transform: translateX(-4px); transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.23,1,0.32,1); }
        @media (hover: hover) and (pointer: fine) {
          .c-post:hover .c-chip { background: var(--c); color: #fff; }
          .c-post:hover .c-post-read { opacity: 1; transform: none; }
        }
        @media (hover: none) { .c-post-read { opacity: 1; transform: none; } }
        @media (max-width: 640px) {
          .c-post { flex-direction: column; gap: 10px; }
          .c-post-meta { justify-items: start; grid-auto-flow: column; gap: 12px; }
        }
        .c-switch [role="radio"][aria-checked="true"] { color: #fff; }

        /* While the profile card is being stretched, nothing on the page can
           be selected, so a fast drag never paints text or images blue. */
        html.is-stretching, html.is-stretching * {
          -webkit-user-select: none !important;
          user-select: none !important;
          cursor: ew-resize !important;
        }
        .c-head p { margin: 0; font-size: 13px; color: var(--faint); text-align: right; }

        .c-case-copy {
          display: grid;
          gap: 4px;
          margin-top: 14px;
          padding: 0;
          border: 0;
          background: none;
          font: inherit;
          text-align: left;
          cursor: pointer;
        }
        div.c-case-copy { cursor: default; }
        .c-case-head { display: flex; align-items: baseline; gap: 10px; font-size: 15px; }
        .c-case-head .c-chip { font-weight: 500; }
        .c-kind { font-family: var(--font-geist-mono), monospace; font-size: 11.5px; color: var(--faint); }
        .c-case-line { font-size: 14px; line-height: 1.55; color: var(--muted); max-width: 46ch; }
        .c-read {
          margin-top: 4px;
          font-size: 13px;
          color: var(--c);
          opacity: 0;
          transform: translateX(-4px);
          transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.16,1,0.3,1);
        }
        @media (hover: hover) and (pointer: fine) { .c-case-tile:hover .c-read { opacity: 1; transform: none; } }
        @media (hover: hover) and (pointer: fine) { .c-case-tile:hover .c-chip { background: var(--c); color: #fff; } }
        /* More work: a deck on the same gray stage as the case studies.
           Two cards peek out behind the one on top. */
        .c-more .c-tile-body { flex: none; }
        .c-more-stage { position: relative; display: block; height: auto; aspect-ratio: 16 / 9; background: #E9E9EC; overflow: hidden; }
        .c-more-tag {
          position: absolute; left: 12px; top: 10px; z-index: 6; white-space: nowrap;
          font-family: var(--font-geist-mono), monospace; font-size: 11px; letter-spacing: 0.02em; color: var(--faint);
          pointer-events: none;
        }
        .c-more-tag b { margin-right: 6px; font-family: var(--font-geist-sans), system-ui, sans-serif; font-size: 12.5px; font-weight: 500; letter-spacing: 0; color: var(--ink); }
        .c-more-hit { position: absolute; inset: 0; z-index: 5; padding: 0; border: 0; background: none; cursor: pointer; }
        .c-more-arrow {
          position: absolute; top: 50%; z-index: 6; display: grid; place-items: center;
          width: 32px; height: 32px; margin-top: -16px; padding: 0; border: 0; border-radius: 50%;
          background: #fff; color: var(--ink); cursor: pointer;
          box-shadow: 0 1px 2px rgba(19,24,27,0.1), 0 6px 14px -6px rgba(19,24,27,0.3);
          transition: transform 0.16s cubic-bezier(0.23,1,0.32,1), background-color 0.16s ease, color 0.16s ease;
        }
        .c-more-arrow.is-prev { left: 3.5%; }
        .c-more-arrow.is-next { right: 3.5%; }
        .c-more-arrow svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .c-more-arrow:active { transform: scale(0.92); }
        @media (hover: hover) and (pointer: fine) { .c-more-arrow:hover { background: var(--c); color: #fff; } }
        .c-more-arrow:focus-visible { outline: 2px solid var(--c); outline-offset: 2px; }
        .c-more-card {
          position: absolute; left: 14%; right: 14%; top: 21%; bottom: 5%;
          border-radius: 6px; overflow: hidden; background: #fff;
          box-shadow: 0 1px 2px rgba(19,24,27,0.08), 0 14px 30px -16px rgba(19,24,27,0.35);
          transform-origin: 50% 0;
        }
        .c-more-card img, .c-more-card video { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
        .c-more-card.is-contain img { object-fit: contain; object-position: center; padding: 4%; }
        .c-more-copy { cursor: default; }
        .c-more-open { display: grid; gap: 4px; padding: 0; border: 0; background: none; font: inherit; text-align: left; cursor: pointer; }
        .c-more-bars { display: flex; align-items: center; gap: 4px; margin-top: 10px; }
        .c-more-bars button { position: relative; width: 22px; height: 16px; padding: 0; border: 0; background: none; cursor: pointer; }
        .c-more-bars button::before { content: ""; position: absolute; left: 0; right: 0; top: 7px; height: 2px; border-radius: 1px; background: rgba(19,24,27,0.14); }
        .c-more-bars button > span { position: absolute; left: 0; top: 7px; height: 2px; width: 0; border-radius: 1px; background: var(--c); }
        .c-more-bars button.is-done > span { width: 100%; background: rgba(19,24,27,0.38); }
        .c-more-bars button.is-on > span { animation: c-more-fill linear forwards; }
        @keyframes c-more-fill { from { width: 0; } to { width: 100%; } }
        /* Taken over by hand: the current bar just reads as "here". */
        .c-more-bars button.is-on.is-static > span { animation: none; width: 100%; }
        .c-more-text { display: block; }
        /* Hidden overflow keeps the text swap tidy. The padding gives the
           title chip back the 6px it reaches out to the left. */
        .c-more-open { overflow: hidden; padding-left: 8px; margin-left: -8px; }
        /* A small lift on the front card, only for real pointers. */
        .c-more-card.is-front > img, .c-more-card.is-front > video { transition: transform 0.2s cubic-bezier(0.23,1,0.32,1); }
        @media (hover: hover) and (pointer: fine) { .c-more-hit:hover ~ .c-more-card.is-front > img, .c-more-hit:hover ~ .c-more-card.is-front > video { transform: scale(1.015); } }
        .c-more-count { margin-left: 8px; font-family: var(--font-geist-mono), monospace; font-size: 11.5px; color: var(--faint); font-variant-numeric: tabular-nums; }
        @media (prefers-reduced-motion: reduce) { .c-more-bars button.is-on > span { animation: none; width: 100%; } }
        .c-soon-media {
          display: grid;
          place-items: center;
          aspect-ratio: 16 / 9;
          flex: none;
          border: 1px dashed rgba(19,24,27,0.18);
          font-size: 13px;
          color: var(--faint);
        }
        @media (hover: hover) and (pointer: fine) { .is-soon:hover .c-tile-body { outline-color: transparent; transform: none; } }
        @media (hover: hover) and (pointer: fine) { .is-soon:hover .c-chip { background: none; color: var(--ink); } }

        .c-timeline { position: relative; list-style: none; margin: 0; padding: 0 0 0 28px; max-width: 680px; }
        .c-timeline::before, .c-line {
          content: "";
          position: absolute;
          left: 3.5px;
          top: 8px;
          bottom: 0;
          width: 1px;
        }
        .c-timeline::before { background: var(--hair); }
        .c-line { display: block; background: #4B5157; transform-origin: top; }
        .c-timeline li { position: relative; padding-bottom: 56px; }
        .c-timeline li:last-child { padding-bottom: 0; }
        .c-dot {
          position: absolute;
          left: -28px;
          top: 6px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          box-shadow: 0 0 0 4px #f4f4f5;
        }
        .c-role { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; }
        .c-role h3 { margin: 0; font-size: 16px; font-weight: 500; color: var(--faint); transition: color 0.25s ease; }
        .c-timeline li.is-on h3 { color: var(--c); }
        .c-role time { font-family: var(--font-geist-mono), monospace; font-size: 11.5px; color: var(--faint); white-space: nowrap; }
        .c-role-body { opacity: 0.35; transform: translateY(6px); transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.23,1,0.32,1); }
        .c-timeline li.is-on .c-role-body { opacity: 1; transform: none; }
        .c-role-title { margin: 2px 0 0; font-size: 14px; color: var(--ink); }
        .c-blurb { margin: 6px 0 0; font-size: 14px; line-height: 1.55; color: var(--muted); }
        .c-soon { display: flex; gap: 8px; margin-top: 14px; }
        .c-soon i { width: 84px; height: 56px; border: 1px dashed rgba(19,24,27,0.18); border-radius: 4px; }
        .c-items { display: grid; gap: 4px; margin-top: 12px; }
        .c-item {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          margin: 0 -8px;
          padding: 8px;
          border: 0;
          border-radius: 6px;
          background: none;
          font: inherit;
          text-align: left;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        @media (hover: hover) and (pointer: fine) { .c-item:hover { background: color-mix(in srgb, var(--c) 10%, transparent); } }
        .c-item-thumb { flex: none; width: 84px; height: 56px; border-radius: 4px; overflow: hidden; background: #E9E9EC; transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease; }
        @media (hover: hover) and (pointer: fine) { .c-item:hover .c-item-thumb { transform: rotate(-2deg) scale(1.06); box-shadow: 0 0 0 2px var(--c); } }
        .c-item-thumb img, .c-item-thumb video { display: block; width: 100%; height: 100%; object-fit: cover; }
        .c-item-text { font-size: 13px; line-height: 1.45; color: var(--muted); }
        .c-item-text strong { display: block; font-weight: 500; color: var(--ink); transition: color 0.2s ease; }
        @media (hover: hover) and (pointer: fine) { .c-item:hover .c-item-text strong { color: var(--c); } }

        /* Rows: the two case studies I most want read each get a full row,
           media on one side and the pitch on the other, alternating sides.
           Driveway and the More work deck sit under them as an even pair. */
        .c-rows { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px 16px; }
        .c-rows .c-tile { grid-column: auto; }
        .c-rows .r-feature { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 36px; align-items: center; }
        .c-rows .r-feature.is-flip { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
        .c-rows .r-feature.is-flip .c-tile-body { order: 2; }
        .c-rows .r-feature .c-tile-body { flex: none; }
        .c-rows .r-feature .c-case-copy { margin-top: 0; gap: 10px; }
        .c-rows .r-feature .c-case-head { flex-direction: column; align-items: flex-start; gap: 8px; font-size: 22px; letter-spacing: -0.01em; }
        .c-rows .r-feature .c-kind { order: -1; }
        .c-rows .r-feature .c-case-line { font-size: 15px; max-width: 34ch; }
        .c-rows .r-feature .c-read {
          justify-self: start; margin-top: 8px; padding: 8px 14px; border-radius: 999px;
          opacity: 1; transform: none; color: var(--ink);
          box-shadow: inset 0 0 0 1px rgba(19,24,27,0.14);
          transition: box-shadow 0.2s ease;
        }
        @media (hover: hover) and (pointer: fine) {
          .c-rows .r-feature:hover .c-read { box-shadow: inset 0 0 0 1.5px var(--c); }
        }
        /* Whether the other work was made for someone or on my own. Quiet,
           so the titles still lead. */
        .c-label {
          font-family: var(--font-geist-mono), monospace; font-size: 11px; line-height: 1; letter-spacing: 0.01em;
          padding: 4px 7px; border-radius: 999px; color: var(--muted); white-space: nowrap;
          box-shadow: inset 0 0 0 1px rgba(19,24,27,0.12);
        }
        .c-label { align-self: center; }
        .c-label.is-client { background: rgba(19,24,27,0.05); box-shadow: none; color: var(--ink); }
        .c-label.is-concept { box-shadow: inset 0 0 0 1px rgba(19,24,27,0.16); }
        .c-more-bars .c-more-all {
          width: auto; height: auto; margin-left: auto; padding: 4px 0;
          font: inherit; font-size: 12.5px; color: var(--muted); white-space: nowrap;
          transition: color 0.15s ease;
        }
        .c-more-bars .c-more-all::before { display: none; }
        @media (hover: hover) and (pointer: fine) { .c-more-bars .c-more-all:hover { color: var(--ink); } }
        .c-more-list { grid-column: 1 / -1; margin: -24px 0 0; padding: 0; list-style: none; border-top: 1px solid rgba(19,24,27,0.08); }
        .c-more-list button {
          display: grid; grid-template-columns: minmax(0, 150px) minmax(0, 1fr) auto 16px; gap: 20px; align-items: center;
          width: 100%; padding: 14px 4px; border: 0; border-bottom: 1px solid rgba(19,24,27,0.08);
          background: none; font: inherit; text-align: left; cursor: pointer;
        }
        .c-more-list-name { font-size: 14px; font-weight: 500; color: var(--ink); }
        .c-more-list-line { font-size: 13.5px; color: var(--muted); }
        .c-more-list-meta { display: flex; align-items: center; gap: 10px; }
        .c-more-list-go { color: var(--faint); transition: transform 0.2s cubic-bezier(0.23,1,0.32,1), color 0.15s ease; }
        @media (hover: hover) and (pointer: fine) {
          .c-more-list button:hover .c-chip { background: var(--c); color: #fff; }
          .c-more-list button:hover .c-more-list-go { color: var(--c); transform: translateX(3px); }
        }
        @media (max-width: 760px) {
          .c-more-list { margin-top: -16px; }
          .c-more-list button { grid-template-columns: minmax(0, 1fr) 16px; gap: 6px 12px; }
          .c-more-list-line, .c-more-list-meta { grid-column: 1; }
          .c-more-list-go { grid-column: 2; grid-row: 1; }
        }
        /* Bleed: a bento of white cards, laid out 7/5 then 5/7. The words sit
           at the top of each card and the work fills the rest, running off
           the bottom edge (and the right, for the two pages), so it can rise
           on hover without showing its end. Driveway stays ahead of More work
           in the source order, so phones and screen readers get the same
           ranking. */
        .c-grid.c-bleed { grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; }
        .c-bleed .b-hrb { grid-column: 1 / span 7; }
        .c-bleed .b-no2 { grid-column: 8 / span 5; }
        .c-bleed .b-dw { grid-column: 6 / span 7; grid-row: 2; }
        .c-bleed .b-more { grid-column: 1 / span 5; grid-row: 2; }
        .c-bleed .c-tile {
          position: relative; overflow: hidden; padding: 20px 20px 0;
          border-radius: 12px; background: #fff;
          box-shadow: inset 0 0 0 1px rgba(19,24,27,0.06);
          outline: 2px solid transparent; outline-offset: 0;
          transition: outline-color 0.18s ease, outline-offset 0.22s cubic-bezier(0.23,1,0.32,1);
        }
        .c-bleed .c-case-copy { order: -1; margin: 0 0 20px; }
        .c-bleed .c-read { display: none; }
        .c-bleed .c-case-tile:not(.c-more) .c-case-head { flex-wrap: wrap; row-gap: 2px; }
        .c-bleed .c-chip { white-space: nowrap; }
        .c-bleed .c-tile-body {
          flex: none; margin-top: auto; margin-bottom: -12px;
          border-radius: 8px 8px 0 0;
          box-shadow: 0 0 0 1px rgba(19,24,27,0.06);
          transition: transform 0.3s cubic-bezier(0.23,1,0.32,1);
        }
        .c-bleed .b-hrb .c-tile-body, .c-bleed .b-dw .c-tile-body { margin-right: -20px; border-radius: 8px 0 0 0; }
        .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media { aspect-ratio: auto; height: 312px; }
        .c-bleed .b-dw .c-case-media { aspect-ratio: auto; height: 272px; background: #fff; }
        .c-bleed .b-more .c-more-stage { aspect-ratio: auto; height: 272px; }
        .c-hrb-shot { display: block; width: 100%; height: 100%; object-fit: cover; object-position: left top; }
        /* The dashboard covers x 100 to 1820 and y 60 to 1024 of the 1920 by
           1080 frame, with a gradient around it. The box takes the
           dashboard's shape and the video is scaled and shifted so only the
           dashboard shows. */
        /* Scaled to cover the box whichever way it's short, so the dashboard
           always runs off the right and bottom. */
        .c-dw-shot { display: block; overflow: hidden; width: 100%; height: 100%; container-type: size; }
        .c-dw-shot video {
          --s: max(calc(100cqw / 1700), calc(100cqh / 940));
          display: block; max-width: none; width: calc(var(--s) * 1920); height: auto;
          margin: calc(var(--s) * -60) 0 0 calc(var(--s) * -100);
        }
        .c-logo { flex: none; align-self: center; width: 16px; height: 16px; border-radius: 2px; margin-right: -3px; }
        /* Clean cards: the name row only. The line is still there for screen
           readers and touch screens, and shows in the trailing note on
           hover. */
        .c-bleed .c-case-copy { margin-bottom: 16px; }
        .c-bleed .c-more-copy { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
        .c-bleed .c-more-copy .c-more-open { min-width: 0; flex: 1; }
        .c-bleed .c-more-copy .c-more-all { flex: none; padding: 0; border: 0; background: none; font: inherit; font-size: 13px; color: var(--muted); cursor: pointer; }
        @media (hover: hover) and (pointer: fine) {
          .c-bleed .c-more-copy .c-more-all:hover { color: var(--ink); }
          .c-bleed .c-case-line, .c-bleed .c-label {
            position: absolute; width: 1px; height: 1px; overflow: hidden;
            clip-path: inset(50%); white-space: nowrap;
          }
        }
        .c-bleed .c-case-line { margin-top: 4px; }
        /* The bars sit in the stage now, top right, across from its tag. */
        .c-more-stage > .c-more-bars { position: absolute; top: 10px; right: 14px; z-index: 30; margin: 0; gap: 2px; }
        .c-more-stage > .c-more-bars button { width: 16px; }
        .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media { height: 340px; }
        .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 300px; }
        /* The note: a small card that trails the cursor. No stroke, just a
           soft lift. The project's name with its color square, then its line
           in a lighter gray. */
        .c-note {
          position: fixed; left: 0; top: 0; z-index: 400; pointer-events: none;
          margin: 18px 0 0 16px; width: max-content; max-width: 248px; padding: 11px 14px 12px;
          border-radius: 10px; background: #fff;
          font-family: var(--font-geist-sans), system-ui, sans-serif; text-align: left;
          box-shadow: 0 2px 6px -2px rgba(19,24,27,0.08), 0 12px 32px -12px rgba(19,24,27,0.22);
          transform-origin: 0 0;
        }
        .c-note-in { display: grid; gap: 5px; }
        .c-note-title { display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 500; line-height: 1.3; color: #13181B; }
        .c-note-dot { flex: none; width: 7px; height: 7px; border-radius: 2px; }
        .c-note-text { font-size: 12.5px; line-height: 1.55; color: #6B7276; text-wrap: pretty; }

        /* Cards, round two: 5 to 4 columns, so the narrow cards aren't
           squeezed, and a little shorter. The name doesn't fill with color on
           hover here (the ring already says it); an arrow slides in. */
        .c-grid.c-bleed { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .c-bleed .b-hrb { grid-column: 1; }
        .c-bleed .b-no2 { grid-column: 2; }
        .c-bleed .b-dw { grid-column: 1; grid-row: 2; }
        .c-bleed .b-more { grid-column: 2; grid-row: 2; }
        /* No. 2: the phones are sized by width and start near the top, so
           they run off the bottom on purpose instead of being clipped at
           their feet. */
        .c-bleed .b-no2 .ps-row { align-items: flex-start; padding-top: 7%; }
        .c-bleed .b-no2 .ps-center { max-height: none; max-width: 31%; }
        .c-bleed .b-no2 .ps-side { max-height: none; max-width: 26%; }
        .c-bleed .b-no2 .ps-side { margin-top: 9%; }
        .c-bleed .b-no2 .ps-left, .c-bleed .b-no2 .ps-right { transform: none; }
        /* More work: the cards take the thumbnails' own wide shape, so
           nothing is cut off at the sides, and run off the bottom. */
        .c-bleed .c-more-card { left: 9%; right: 9%; top: 76px; bottom: auto; aspect-ratio: 16 / 10; }
        .c-bleed .c-more-tag { left: 18px; top: 16px; }
        .c-bleed .c-more-stage > .c-more-bars { top: 17px; right: 18px; }
        .c-bleed .c-tile { cursor: pointer; }
        .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media { height: 300px; }
        .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 272px; }
        .c-bleed .c-case-head { align-items: center; gap: 8px; }
        .c-bleed .c-chip { padding: 0; margin: 0; }
        .c-bleed .c-logo { width: 20px; height: 20px; border-radius: 3px; margin: 0 2px 0 0; }
        .c-go { display: none; }
        .c-bleed .c-go {
          display: grid; place-items: center; margin-left: auto; width: 22px; height: 22px;
          border-radius: 50%; color: var(--muted);
          opacity: 0; transform: translateX(-4px);
          transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.23,1,0.32,1), background-color 0.18s ease, color 0.18s ease;
        }
        .c-go svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
        @media (hover: hover) and (pointer: fine) {
          .c-bleed .c-tile:hover .c-chip { background: none; color: var(--ink); }
          .c-bleed .c-tile:hover .c-go { opacity: 1; transform: none; background: var(--c); color: #fff; }
        }
        @media (hover: none) { .c-bleed .c-go { opacity: 1; transform: none; } }

        /* Even 2 x 2, all four the same height, and every slab runs off the
           card's right and bottom edges, so the four read as one set. */
        .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media,
        .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 360px; }
        .c-bleed .b-no2 .c-tile-body, .c-bleed .b-more .c-tile-body { margin-right: -20px; border-radius: 8px 0 0 0; }
        /* No. 2: three phones lined up from the left, the third cut off by
           the edge, like the screenshots in the other cards. */
        .c-bleed .b-no2 .ps-row { justify-content: flex-start; align-items: flex-start; gap: 4%; padding: 7% 0 0 6%; }
        .c-bleed .b-no2 .ps-phone { flex: none; width: 34%; max-width: none; max-height: none; margin: 0; transform: none; border-radius: 5cqw; }
        .c-bleed .b-no2 .ps-glow { left: 30%; }
        /* More work: the deck sits left and runs off the edge too. Arrows
           join the bars up top, so nothing covers the thumbnails. */
        .c-bleed .b-more .c-more-card { left: 24px; right: -4%; top: 64px; }
        .c-bleed .b-more .c-more-tag { left: 24px; top: 20px; }
        .c-bleed .c-more-stage > .c-more-bars { top: 19px; right: 66px; }
        .c-bleed .c-more-arrow { top: 16px; margin: 0; width: 26px; height: 26px; box-shadow: 0 0 0 1px rgba(19,24,27,0.08), 0 2px 6px -2px rgba(19,24,27,0.16); }
        .c-bleed .c-more-arrow svg { width: 12px; height: 12px; }
        .c-bleed .c-more-arrow.is-prev { left: auto; right: 194px; }
        .c-bleed .c-more-arrow.is-next { right: 36px; }
        /* Narrower cards: the bars give way so a long name never meets the
           arrows. */
        @media (max-width: 1100px) {
          .c-bleed .c-more-stage > .c-more-bars { visibility: hidden; }
          .c-bleed .c-more-arrow.is-prev { right: 68px; }
        }
        @media (max-width: 760px) {
          .c-grid.c-bleed { grid-template-columns: minmax(0, 1fr); }
          .c-bleed .b-hrb, .c-bleed .b-no2, .c-bleed .b-dw, .c-bleed .b-more { grid-column: 1 / -1; }
          .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media, .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 232px; }
        }

        /* The top drawer, for smaller desktops (shown by the 1360px rule). */
        .c-drawer.td { display: none; }
        .c-drawer.td.is-hidden { visibility: hidden; }
        .c-drawer-note { margin: 8px 10px 0; padding-top: 10px; border-top: 1px solid rgba(19,24,27,0.07); font-size: 12px; color: var(--faint); }
        .c-drawer-links { display: grid; gap: 2px; margin-top: 4px; }
        .c-drawer-links a {
          display: flex; align-items: center; gap: 10px; height: 30px; padding: 0 10px; border-radius: 8px;
          font-size: 13px; color: var(--ink); text-decoration: none;
        }
        .c-drawer-links svg { width: 13px; height: 13px; fill: currentColor; color: var(--muted); }
        @media (hover: hover) and (pointer: fine) { .c-drawer-links a:hover { background: rgba(19,24,27,0.04); } }
        @media (prefers-reduced-motion: reduce) { .c-note { transition: none; } }
        @media (hover: hover) and (pointer: fine) {
          .c-bleed .c-tile:hover { outline-color: var(--c); outline-offset: 4px; }
          .c-bleed .c-tile:hover .c-tile-body { outline-color: transparent; transform: translateY(-6px); }
        }
        @media (max-width: 760px) {
          .c-grid.c-bleed { grid-template-columns: minmax(0, 1fr); }
          .c-bleed .b-hrb, .c-bleed .b-no2, .c-bleed .b-dw, .c-bleed .b-more { grid-column: 1 / -1; grid-row: auto; }
          .c-bleed .c-tile { padding: 18px 18px 0; }
          .c-bleed .b-hrb .c-tile-body, .c-bleed .b-dw .c-tile-body { margin-right: -18px; }
          .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media, .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 232px; }
        }
        /* More work keeps every row on one line, so the card never changes
           height as the projects cycle. */
        .c-more-copy .c-case-head { white-space: nowrap; }
        .c-more-copy .c-case-line { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
        .c-more-open { max-width: 100%; }
        .c-more-text { min-width: 0; }
        .c-more-count { white-space: nowrap; }
        @media (max-width: 760px) {
          .c-grid.c-bleed { grid-template-columns: minmax(0, 1fr); gap: 40px; }
          .c-bleed .b-hrb, .c-bleed .b-no2, .c-bleed .b-dw, .c-bleed .b-more { grid-column: 1 / -1; grid-row: auto; }
          .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media, .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 240px; }
          .c-hrb-shot, .c-dw-shot { left: 24px; top: 24px; }
          .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media, .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage { height: 260px; }
          .c-bleed .b-no2 .c-tile-body, .c-bleed .b-more .c-tile-body { margin-right: -18px; }
          .c-bleed .b-more .c-more-card { left: 18px; top: 56px; }
          .c-bleed .b-more .c-more-tag { left: 18px; top: 18px; }
          .c-bleed .c-more-arrow.is-prev { right: 66px; }
          .c-bleed .c-more-arrow.is-next { right: 34px; }
        }
        /* Below 1360px the side nav would crowd the page, so it gives way to
           the drawer at the top and the page centers in the full width. */
        @media (max-width: 1360px) {
          .c-nav { display: none; }
          .c-drawer.td { display: block; }
          .c-main { width: min(1000px, 100% - 160px); }
        }

        @media (max-width: 1180px) {
          .c-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .c-span-2, .c-span-3 { grid-column: span 1; }
          .c-span-4, .c-span-6 { grid-column: span 2; }
        }
        @media (max-width: 820px) {
          .c-rows .r-feature, .c-rows .r-feature.is-flip { grid-template-columns: minmax(0, 1fr); gap: 14px; }
          .c-rows .r-feature.is-flip .c-tile-body { order: 0; }
          .c-rows .r-feature .c-case-head { flex-direction: row; align-items: baseline; font-size: 18px; }
          .c-rows .r-feature .c-kind { order: 0; }
        }
        @media (max-width: 900px) {
          .c-nav { display: none; }
          .c-drawer.td { display: none !important; }
          .c-bar {
            position: sticky;
            top: 0;
            z-index: 50;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding: 10px 24px;
            background: rgba(244,244,245,0.92);
            font-size: 14px;
          }
          .c-bar strong { font-weight: 500; white-space: nowrap; }
          .c-bar span { display: flex; gap: 14px; }
          .c-bar button { padding: 8px 0; border: 0; background: none; font: inherit; font-size: 13px; color: var(--muted); cursor: pointer; }
          .c-main { width: auto; margin: 0; padding: 48px 24px 72px; }
        }
        @media (max-width: 640px) {
          .c-grid { grid-template-columns: minmax(0, 1fr); }
          .c-span-2, .c-span-3, .c-span-4, .c-span-6 { grid-column: span 1; }
          .c-rows { grid-template-columns: minmax(0, 1fr); gap: 48px; }
          .c-plinth.is-wide { min-height: 420px; }
          .c-shrink { transform: none; }
          .c-section { margin-top: 80px; }
          .c-section.is-first { margin-top: 48px; }
          .c-band { margin: 32px -24px 0; }
          .c-head { flex-direction: column; align-items: flex-start; gap: 10px; }
          .c-head p { text-align: left; }
        }
        /* Touch: the read link is always shown, since there is no hover to reveal it. */
        @media (hover: none) {
          .c-read { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .c-role-body, .c-tile-body, .c-item-thumb, .c-item { transition: none; }
          .c-case-tile:active .c-tile-body, .c-item:active { transform: none; }
        }

        /* Thumbnails, round three. One system for all four: the same gray
           stage at the same 16:10 shape, set inside the card with even
           padding, so every card is the same size. The work sits framed in
           the middle of its stage instead of running off the card. */
        .c-bleed .c-tile { padding: 20px; }
        .c-bleed .c-tile-body,
        .c-bleed .b-hrb .c-tile-body, .c-bleed .b-no2 .c-tile-body,
        .c-bleed .b-dw .c-tile-body, .c-bleed .b-more .c-tile-body {
          margin: auto 0 0; border-radius: 8px; overflow: hidden;
        }
        .c-bleed .b-hrb .c-case-media, .c-bleed .b-no2 .c-case-media,
        .c-bleed .b-dw .c-case-media, .c-bleed .b-more .c-more-stage {
          position: relative; height: auto; aspect-ratio: 16 / 9; background: #ECECEE;
        }
        @media (hover: hover) and (pointer: fine) {
          .c-bleed .c-tile:hover .c-tile-body { transform: none; }
        }
        /* H&R Block: a walk down the Austin page, like the screen recordings
           on the other cards. The camera holds on the top, then moves in on
           the headline, the band about you, How it works, the appointment
           card, the reasons to upload early, Review and file, and the last
           call to action, then glides back up to the top it started from. One image, moved with
           transform only. */
        .c-bleed .b-hrb .c-case-media { background: #fff; }
        .c-walk { position: absolute; inset: 0; overflow: hidden; }
        .c-walk img {
          display: block; width: 100%; height: auto; max-width: none;
          transform-origin: 0 0; will-change: transform;
          animation: c-walk 22.3s infinite;
        }
        @keyframes c-walk {
          0.00%, 7.62% { transform: translate(0.000%, 0.000%) scale(1.0000); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* top */
          11.66%, 19.28% { transform: translate(-98.077%, -9.761%) scale(1.9231); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* headline */
          23.32%, 30.94% { transform: translate(-11.538%, -24.370%) scale(1.1538); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* about you */
          34.98%, 42.60% { transform: translate(-7.333%, -67.456%) scale(2.0000); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* how it works */
          46.64%, 54.26% { transform: translate(-145.000%, -102.657%) scale(3.0000); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* appointment card */
          58.30%, 65.92% { transform: translate(-5.556%, -57.123%) scale(1.1111); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* upload early */
          69.96%, 77.58% { transform: translate(-3.571%, -67.713%) scale(1.0714); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* review and file */
          81.61%, 89.24% { transform: translate(-12.500%, -95.986%) scale(1.2500); animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); } /* next step */
          100% { transform: translate(0.000%, 0.000%) scale(1.0000); } /* back up to the top, where it starts */
        }
        @media (prefers-reduced-motion: reduce) { .c-walk img { animation: none; } }
        /* Driveway: the whole recording, zooms and all, as on the live
           site. The stage is 16:9 like the recording, so it fits exactly. */
        .c-dw-fit { position: absolute; inset: 0; overflow: hidden; }
        .c-dw-fit video { display: block; width: 100%; height: 100%; object-fit: cover; }
        /* No. 2: its own dark stage with the phones whole and centered, the
           same scene the case study opens on. */
        .c-bleed .b-no2 .ps-row { justify-content: center; align-items: center; gap: 3%; padding: 0; }
        .c-bleed .b-no2 .ps-phone { flex: 0 1 auto; width: auto; margin: 0; }
        .c-bleed .b-no2 .ps-center { max-height: 86%; max-width: 32%; border-radius: 3.85cqw; }
        .c-bleed .b-no2 .ps-side { max-height: 72%; max-width: 26%; border-radius: 3.25cqw; }
        .c-bleed .b-no2 .ps-left { transform: rotate(-1deg) translateY(8%); }
        .c-bleed .b-no2 .ps-right { transform: rotate(1deg) translateY(8%); }
        .c-bleed .b-no2 .ps-glow { left: 50%; }
        /* More work: a centered deck, whole, with room on both sides for the
           arrows and a caption row under it. */
        .c-bleed .b-more .c-more-stage { container-type: size; }
        .c-bleed .b-more .c-more-card {
          top: 13%; bottom: auto; right: auto; aspect-ratio: auto;
          height: calc(87cqh - 48px);
          width: calc((87cqh - 48px) * 1.7778);
          left: calc(50% - (87cqh - 48px) * 0.8889);
        }
        .c-bleed .b-more .c-more-tag { top: auto; bottom: 15px; left: 18px; }
        .c-bleed .c-more-stage > .c-more-bars { display: flex; top: auto; bottom: 14px; right: 18px; }
        .c-bleed .c-more-arrow {
          top: calc(13% + (87cqh - 48px) / 2); margin-top: -15px; width: 30px; height: 30px;
          box-shadow: 0 0 0 1px rgba(19,24,27,0.06), 0 4px 10px -4px rgba(19,24,27,0.25);
        }
        .c-bleed .c-more-arrow.is-prev { left: calc(25% - (87cqh - 48px) * 0.4444 - 15px); right: auto; }
        .c-bleed .c-more-arrow.is-next { right: calc(25% - (87cqh - 48px) * 0.4444 - 15px); left: auto; }
        @media (max-width: 760px) {
          .c-grid.c-bleed { gap: 16px; }
          .c-bleed .c-tile { padding: 16px; }
          .c-bleed .c-case-copy { margin-bottom: 14px; }
          .c-bleed .c-more-stage > .c-more-bars { display: none; }
          .c-bleed .b-more .c-more-card { height: calc(87cqh - 40px); width: calc((87cqh - 40px) * 1.7778); left: calc(50% - (87cqh - 40px) * 0.8889); }
          .c-bleed .c-more-arrow { top: calc(13% + (87cqh - 40px) / 2); width: 28px; height: 28px; margin-top: -14px; }
          .c-bleed .c-more-arrow.is-prev { left: calc(25% - (87cqh - 40px) * 0.4444 - 14px); }
          .c-bleed .c-more-arrow.is-next { right: calc(25% - (87cqh - 40px) * 0.4444 - 14px); }
          .c-bleed .b-more .c-more-tag { bottom: 12px; left: 14px; }
        }
        /* Touch screens can't point, so the line shows, held to two lines
           so the cards stay close in height. */
        @media (hover: none) {
          .c-bleed .c-case-line { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        }
        /* Phones: the deck takes sideways swipes (vertical scrolling still
           belongs to the page). The gray stage holds only the deck and the
           project's name; the arrows move to their own row in the white card
           under it, with a count between them. Desktop is untouched. */
        @media (hover: none) { .c-bleed .c-more-stage { touch-action: pan-y; } }
        .c-more-controls { display: none; }
        .c-line-short { display: none; }
        @media (max-width: 760px) {
          .c-bleed .c-line-full { display: none; }
          .c-bleed .c-line-short { display: inline; }
          .c-bleed .c-more-stage > .c-more-arrow { display: none; }
          .c-bleed .c-more-stage > .c-more-bars { display: flex; visibility: hidden; }
          .c-bleed .b-more .c-more-card { top: 11%; height: calc(89cqh - 38px); width: calc((89cqh - 38px) * 1.7778); left: calc(50% - (89cqh - 38px) * 0.8889); }
          .c-bleed .b-more .c-more-tag { bottom: 11px; }
          .c-more-controls {
            display: flex; align-items: center; justify-content: space-between;
            margin-top: 12px;
          }
          .c-more-ctl {
            display: grid; place-items: center; width: 44px; height: 44px; padding: 0;
            border: 0; border-radius: 50%; background: #F1F1F3; color: var(--ink); cursor: pointer;
            transition: transform 0.16s cubic-bezier(0.23,1,0.32,1), background-color 0.16s ease;
          }
          .c-more-ctl:active { transform: scale(0.94); background: #E6E6E9; }
          .c-more-ctl:focus-visible { outline: 2px solid var(--c); outline-offset: 2px; }
          .c-more-ctl svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
          .c-more-count { font-family: var(--font-geist-mono), monospace; font-size: 12px; letter-spacing: 0.02em; color: var(--muted); font-variant-numeric: tabular-nums; }
        }
      `}</style>
    </div>
  );
}
