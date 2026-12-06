"use client";

import type { Post } from "@/content/posts";

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** A written post, on the same system as the case studies: a white page and
 *  one centered reading column, with photos breaking a little wider on gray
 *  panels. Rendered inside the shared overlay; its sections get the same
 *  side nav the case studies use. */
export default function WritingPost({ post, onClose }: { post: Post; onClose?: () => void }) {
  const { Component } = post;

  return (
    <div className="cs-body">
      <article className="wp">
        <header id="intro" className="wp-head">
          <p className="wp-date">
            {formatDate(post.date)} · {post.readingTime} read
          </p>
          <h1 className="wp-title">{post.title}</h1>
        </header>

        <Component />

        <footer className="wp-foot">
          <button type="button" onClick={onClose} className="wp-back">
            <span aria-hidden>←</span> Back to writing
          </button>
        </footer>
      </article>

      <style>{`
        .wp {
          --wp-ink: #171717;
          --wp-body: #635D58;
          --wp-label: #928C88;
          --wp-panel: #F8F8F8;
          min-height: 100%;
          padding: 96px 24px 96px;
          background: #fff;
          font-family: var(--font-geist-sans), -apple-system, "Segoe UI", system-ui, sans-serif;
        }
        .wp > * { max-width: 620px; margin-left: auto; margin-right: auto; }

        .wp-head { margin-bottom: 40px; scroll-margin-top: 32px; }
        .wp-date { margin: 0 0 10px; font-size: 15px; color: var(--wp-label); }
        .wp-title { margin: 0; font-size: 26px; font-weight: 500; line-height: 1.3; letter-spacing: -0.015em; color: var(--wp-ink); }

        .wp-p { margin: 0 auto 20px; font-size: 17px; line-height: 1.65; letter-spacing: 0.005em; color: var(--wp-body); }
        .wp-h2 { margin: 72px auto 14px; font-size: 21px; font-weight: 500; line-height: 1.4; letter-spacing: -0.01em; color: var(--wp-ink); scroll-margin-top: 32px; }
        .wp-h3 { margin: 40px auto 10px; font-size: 17px; font-weight: 500; color: var(--wp-ink); }
        .wp-ul, .wp-ol { margin: 0 auto 20px; padding-left: 20px; }
        .wp-li { margin-bottom: 8px; font-size: 17px; line-height: 1.6; color: var(--wp-body); }
        .wp-a { color: var(--wp-ink); text-decoration: underline; text-underline-offset: 3px; }
        .wp-quote { margin: 0 auto 20px; padding-left: 20px; border-left: 2px solid #E6E2DE; }
        .wp-hr { margin: 56px auto; border: 0; border-top: 1px solid rgba(23,23,23,0.08); }

        /* Media: a gray panel a little wider than the text, with a caption. */
        .wp > .wp-fig { max-width: 760px; margin: 44px auto 52px; }
        .wp-panel { display: grid; place-items: center; padding: 40px 24px; border-radius: 12px; background: var(--wp-panel); }
        .wp-fig figcaption { margin-top: 14px; font-size: 15px; line-height: 1.5; color: var(--wp-label); text-align: center; }
        .wp-photo { display: block; height: 440px; width: auto; max-width: 100%; object-fit: cover; border-radius: 12px; }
        .wp-screens { display: flex; justify-content: center; gap: 16px; }
        .wp-screen { display: block; height: 440px; width: auto; border-radius: 18px; box-shadow: 0 30px 50px -30px rgba(23,23,23,0.35); }

        .wp-foot { margin-top: 96px; padding-top: 28px; border-top: 1px solid rgba(23,23,23,0.08); }
        .wp-back { display: inline-flex; gap: 8px; padding: 0; border: 0; background: none; font: inherit; font-size: 15px; color: var(--wp-label); cursor: pointer; transition: color 0.15s ease, transform 0.1s ease; }
        .wp-back:active { transform: scale(0.97); }
        @media (hover: hover) and (pointer: fine) { .wp-back:hover { color: var(--wp-ink); } }

        @media (max-width: 640px) {
          .wp { padding: 56px 20px 72px; }
          .wp-title { font-size: 23px; }
          .wp-p, .wp-li { font-size: 16px; }
          .wp-panel { padding: 24px 12px; }
          .wp-photo { height: auto; width: 100%; max-width: 280px; }
          .wp-screens { width: 100%; gap: 8px; }
          .wp-screen { height: auto; width: 0; flex: 1; border-radius: 10px; }
        }
      `}</style>
    </div>
  );
}
