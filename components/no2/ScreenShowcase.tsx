"use client";

import { useEffect, useRef } from "react";

/** A real screen recording inside a drawn iPhone. It only loads and plays
 *  while it's near the screen: the page has eight of them. */
export function PhoneRecording({ src, label, width = 260 }: { src: string; label: string; width?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // In the overlay the page scrolls inside its own container.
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
    <div className="pr-device" style={{ width: `min(${width}px, 78%)` }}>
      <div className="pr-phone">
        <div className="pr-screen">
          <video disablePictureInPicture ref={ref} aria-label={label} preload="none" muted loop playsInline />
        </div>
      </div>
      <style>{`
        /* The device is the size container, so its radii follow its width. */
        .pr-device { container-type: inline-size; }
        .pr-phone {
          position: relative; padding: 3.4%; border-radius: 15cqw; background: #16181A;
          box-shadow: inset 0 0 0 1.5px #3A3D41, 0 40px 60px -30px rgba(23,23,23,0.4), 0 10px 20px -10px rgba(23,23,23,0.2);
        }
        .pr-phone::before, .pr-phone::after { content: ""; position: absolute; width: 1.2%; border-radius: 2px; background: #2A2D30; }
        .pr-phone::before { right: -1.1%; top: 27%; height: 13%; }
        .pr-phone::after { left: -1.1%; top: 22%; height: 7%; box-shadow: 0 9cqw 0 #2A2D30, 0 21cqw 0 #2A2D30; }
        .pr-screen { position: relative; aspect-ratio: 1320 / 2868; overflow: hidden; border-radius: 11.6cqw; background: #F4F4F5; }
        .pr-screen video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      `}</style>
    </div>
  );
}
