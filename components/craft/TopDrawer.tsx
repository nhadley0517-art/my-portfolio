"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Item = { label: string; icon: ReactNode };

const EASE = [0.23, 1, 0.32, 1] as const;

/** The side nav's stand-in on smaller desktops, where it would crowd the
 *  page: a pill at the top of the screen naming the section you're in.
 *  Pressing it drops a small panel with the same links, and anything passed
 *  as `footer` under them. It closes on a pick, a press anywhere else, or
 *  Escape. Where it sits and when it shows is up to `className`. */
export default function TopDrawer({
  items,
  active,
  onNavigate,
  footer,
  className = "",
}: {
  items: Item[];
  active?: string;
  onNavigate: (label: string) => void;
  footer?: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const cur = items.find((n) => n.label === active) ?? items[0];

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className={`td ${className}`}>
      <button
        type="button"
        className="td-pill"
        aria-expanded={open}
        aria-controls="td-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="td-icon" aria-hidden>
          {open ? (
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
            </svg>
          ) : (
            cur?.icon
          )}
        </span>
        <span className="td-label">{open ? "Close" : cur?.label}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="td-panel"
            className="td-panel"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            <nav aria-label="Sections">
              {items.map((n) => (
                <button
                  key={n.label}
                  type="button"
                  className={n.label === active ? "is-on" : undefined}
                  aria-current={n.label === active ? "true" : undefined}
                  onClick={() => {
                    setOpen(false);
                    onNavigate(n.label);
                  }}
                >
                  <span className="td-icon" aria-hidden>
                    {n.icon}
                  </span>
                  {n.label}
                </button>
              ))}
            </nav>
            {footer}
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        .td { position: fixed; top: 16px; left: 50%; z-index: 60; transform: translateX(-50%); color: #13181B; }
        .td-pill {
          display: flex; align-items: center; gap: 8px; margin: 0 auto; height: 36px; padding: 0 16px 0 12px;
          border: 0; border-radius: 999px; background: rgba(255,255,255,0.9); color: #13181B;
          font: inherit; font-size: 13px; cursor: pointer; white-space: nowrap;
          box-shadow: 0 0 0 1px rgba(19,24,27,0.07), 0 6px 18px -10px rgba(19,24,27,0.25);
          -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
          transition: transform 0.12s ease;
        }
        .td-pill:active { transform: scale(0.97); }
        .td-pill:focus-visible { outline: 2px solid #13181B; outline-offset: 2px; }
        .td-label { max-width: 200px; overflow: hidden; text-overflow: ellipsis; }
        .td-icon { display: grid; place-items: center; width: 16px; height: 16px; color: #9AA0A4; }
        .td-icon svg { width: 16px; height: 16px; }
        .td-panel {
          position: absolute; top: 46px; left: 50%; width: 240px; margin-left: -120px; padding: 8px;
          border-radius: 12px; background: #fff; transform-origin: 50% 0;
          box-shadow: 0 0 0 1px rgba(19,24,27,0.07), 0 16px 36px -16px rgba(19,24,27,0.3);
        }
        .td-panel nav { display: grid; gap: 2px; }
        .td-panel nav button {
          display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 10px;
          border: 0; border-radius: 8px; background: none; font: inherit; font-size: 13px;
          color: #6B7276; text-align: left; cursor: pointer;
        }
        .td-panel nav button.is-on { color: #13181B; background: rgba(19,24,27,0.05); }
        @media (hover: hover) and (pointer: fine) { .td-panel nav button:hover { color: #13181B; background: rgba(19,24,27,0.04); } }
        .td-panel nav button:focus-visible { outline: 2px solid #13181B; outline-offset: -2px; }
        @media (prefers-reduced-motion: reduce) { .td-pill { transition: none; } }
      `}</style>
    </div>
  );
}
