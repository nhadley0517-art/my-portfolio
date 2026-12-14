"use client";

import type { ReactNode } from "react";

/* Small pieces several case studies share, on top of the kit: cards, a
 * numbered list, a phone frame, a quote, credits, and a closing note with
 * a link out. Same grays, radius and rhythm as the kit. */

/** A row of white cards on a gray panel. Two, three or four across. */
export function Cards({ items, cols = 3 }: { items: { k?: string; title: string; body?: ReactNode }[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`cx-cards is-${cols}`}>
      {items.map((c) => (
        <div key={c.title} className="cx-card">
          {c.k && <p className="cx-k">{c.k}</p>}
          <strong>{c.title}</strong>
          {c.body && <p>{c.body}</p>}
        </div>
      ))}
      <style>{CSS}</style>
    </div>
  );
}

/** Numbered changes or steps, two columns on a wide screen. */
export function Numbered({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="cx-num">
      {items.map((c, i) => (
        <li key={c.title}>
          <span className="cx-n">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <strong>{c.title}</strong>
            <p>{c.body}</p>
          </div>
        </li>
      ))}
      <style>{CSS}</style>
    </ol>
  );
}

/** A phone-shaped frame with a label above it. `iframe` renders a live
 *  mockup at its native 393x852 size, scaled to the frame. */
export function Phone({ label, src, iframe, alt }: { label?: string; src: string; iframe?: boolean; alt: string }) {
  return (
    <figure className="cx-phone-wrap">
      {label && <figcaption className="cx-k">{label}</figcaption>}
      <div className="cx-phone">
        {iframe ? (
          <iframe src={src} title={alt} loading="lazy" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading="lazy" decoding="async" />
        )}
      </div>
      <style>{CSS}</style>
    </figure>
  );
}

export function Quote({ children, by }: { children: ReactNode; by: string }) {
  return (
    <blockquote className="cx-quote">
      <p>{children}</p>
      <cite>{by}</cite>
      <style>{CSS}</style>
    </blockquote>
  );
}

export function Credits({ people, note }: { people: { name: string; role: string; me?: boolean }[]; note?: string }) {
  return (
    <div>
      <ul className="cx-credits">
        {people.map((p) => (
          <li key={p.name} className={p.me ? "is-me" : ""}>
            <strong>{p.name}</strong>
            <span>{p.role}</span>
          </li>
        ))}
      </ul>
      {note && <p className="cx-note">{note}</p>}
      <style>{CSS}</style>
    </div>
  );
}

/** A plain closing line, with an optional link out to the live product. */
export function Closing({ note, href, label }: { note?: ReactNode; href?: string; label?: string }) {
  return (
    <div className="cx-closing">
      {note && <p className="cx-note">{note}</p>}
      {href && (
        <a href={href} target="_blank" rel="noopener noreferrer" className="cx-link">
          {label} <span aria-hidden>↗</span>
        </a>
      )}
      <style>{CSS}</style>
    </div>
  );
}

const CSS = `
  .cx-cards { display: grid; gap: 8px; width: 100%; }
  .cx-cards.is-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cx-cards.is-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .cx-cards.is-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .cx-card { padding: 22px; border-radius: 10px; background: #fff; box-shadow: 0 1px 2px rgba(23,23,23,0.04), 0 12px 32px -18px rgba(23,23,23,0.18); }
  .cx-card strong { display: block; font-size: 16px; font-weight: 500; line-height: 1.4; color: var(--ck-ink); }
  .cx-card p { margin: 8px 0 0; font-size: 14.5px; line-height: 1.55; color: var(--ck-body); }
  .cx-k { margin: 0 0 8px; font-size: 13px; color: var(--ck-label); }
  .cx-card .cx-k { margin: 0 0 10px; color: var(--ck-accent); }

  .cx-num { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 40px; margin: 40px 0 0; padding: 0; list-style: none; }
  .cx-num li { display: flex; gap: 14px; }
  .cx-n { flex: none; width: 22px; padding-top: 2px; font-family: var(--font-geist-mono), monospace; font-size: 12px; color: var(--ck-label); }
  .cx-num strong { display: block; font-size: 16px; font-weight: 500; line-height: 1.4; color: var(--ck-ink); }
  .cx-num p { margin: 4px 0 0; font-size: 15px; line-height: 1.55; color: var(--ck-body); }

  .cx-phone-wrap { margin: 0; display: grid; justify-items: center; }
  .cx-phone-wrap .cx-k { margin: 0 0 12px; }
  .cx-phone {
    position: relative; width: 220px; height: 477px; border-radius: 26px; overflow: hidden; background: #000;
    box-shadow: 0 1px 2px rgba(23,23,23,0.08), 0 22px 44px -22px rgba(23,23,23,0.4);
  }
  .cx-phone img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
  .cx-phone iframe { display: block; width: 393px; height: 852px; border: 0; transform: scale(0.5598); transform-origin: 0 0; }

  .cx-quote { margin: 36px 0 0; max-width: 580px; padding-left: 20px; border-left: 2px solid var(--ck-accent); }
  .cx-quote p { margin: 0; font-size: 19px; font-weight: 500; line-height: 1.45; letter-spacing: -0.01em; color: var(--ck-ink); }
  .cx-quote cite { display: block; margin-top: 10px; font-size: 14px; font-style: normal; color: var(--ck-label); }

  .cx-credits { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 32px; margin: 36px 0 0; padding: 0; list-style: none; }
  .cx-credits li { display: grid; gap: 2px; }
  .cx-credits strong { font-size: 15px; font-weight: 500; color: var(--ck-ink); }
  .cx-credits span { font-size: 14px; line-height: 1.45; color: var(--ck-label); }
  .cx-credits li.is-me strong { color: var(--ck-accent); }
  .cx-note { margin: 24px 0 0; max-width: 580px; font-size: 14px; line-height: 1.6; color: var(--ck-label); }

  /* Note first, then the way out. A real gap so the button never crowds the text. */
  .cx-closing { display: flex; flex-direction: column; align-items: flex-start; gap: 28px; margin-top: 56px; padding-top: 32px; border-top: 1px solid rgba(23,23,23,0.08); }
  .cx-closing .cx-note { margin: 0; }
  .cx-link {
    display: inline-flex; align-items: center; gap: 8px; padding: 12px 20px; border-radius: 999px;
    background: var(--ck-ink); color: #fff; font-size: 15px; font-weight: 500; text-decoration: none;
    transition: transform 0.16s cubic-bezier(0.23,1,0.32,1);
  }
  .cx-link:active { transform: scale(0.97); }
  @media (hover: hover) and (pointer: fine) { .cx-link:hover { background: var(--ck-accent); } }

  @media (max-width: 760px) {
    .cx-cards.is-3, .cx-cards.is-4 { grid-template-columns: minmax(0, 1fr); }
    .cx-cards.is-2 { grid-template-columns: minmax(0, 1fr); }
    .cx-num { grid-template-columns: minmax(0, 1fr); gap: 24px; }
    .cx-credits { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .cx-phone { width: 180px; height: 390px; }
    .cx-phone iframe { transform: scale(0.458); }
  }
`;
