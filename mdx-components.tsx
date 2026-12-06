import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

/** Styling for everything written in MDX, on the same system as the case
 *  studies (components/case/kit.tsx): warm grays, 17px body, 21px headings,
 *  media on soft gray panels with a short caption. The classes are styled in
 *  WritingPost. */

/** "Freshman year" → "freshman-year", so a heading can be a nav target. */
const slugify = (node: ReactNode) =>
  String(Array.isArray(node) ? node.join("") : node)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** One photo on a panel, with a caption. */
function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="wp-fig">
      <div className="wp-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="wp-photo" src={src} alt={alt} loading="lazy" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** App screens side by side on one panel, the same height as a Figure. */
function Screens({ shots, caption }: { shots: { src: string; alt: string }[]; caption?: string }) {
  return (
    <figure className="wp-fig">
      <div className="wp-panel">
        <div className="wp-screens">
          {shots.map((s) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.src} className="wp-screen" src={s.src} alt={s.alt} loading="lazy" />
          ))}
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 id={slugify(children)} className="wp-h2">
        {children}
      </h2>
    ),
    h3: ({ children }) => <h3 className="wp-h3">{children}</h3>,
    p: ({ children }) => <p className="wp-p">{children}</p>,
    ul: ({ children }) => <ul className="wp-ul">{children}</ul>,
    ol: ({ children }) => <ol className="wp-ol">{children}</ol>,
    li: ({ children }) => <li className="wp-li">{children}</li>,
    a: ({ href, children }) => (
      <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noopener noreferrer" : undefined} className="wp-a">
        {children}
      </a>
    ),
    blockquote: ({ children }) => <blockquote className="wp-quote">{children}</blockquote>,
    hr: () => <hr className="wp-hr" />,
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    img: (props) => <img {...props} className="wp-photo" />,
    Figure,
    Screens,
    ...components,
  };
}
