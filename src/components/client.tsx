"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Fades in every `.rv` element as it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e, i) => {
          if (!e.isIntersecting) return;
          setTimeout(() => e.target.classList.add("in"), i * 90);
          io.unobserve(e.target);
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Fixed top bar that gets a background once the page scrolls. */
export function NavShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <nav className={`nav${scrolled ? " scrolled" : ""}`}>{children}</nav>;
}

export function Countdown({ target }: { target: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setLeft(Math.max(0, (t - Date.now()) / 1000));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [target]);

  const d = left === null ? "--" : String(Math.floor(left / 86400));
  const h = left === null ? "--" : String(Math.floor((left % 86400) / 3600)).padStart(2, "0");
  const m = left === null ? "--" : String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  return (
    <div className="count" aria-label="Release countdown">
      <div><b>{d}</b><small>Din</small></div>
      <div><b>{h}</b><small>Ghante</small></div>
      <div><b>{m}</b><small>Minute</small></div>
    </div>
  );
}

/** Wraps any content in a button that plays a YouTube video in a lightbox. */
export function VideoTrigger({ youtubeId, title, className, children }: { youtubeId: string; title: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-label={`Play ${title}`}>
        {children}
      </button>
      {open &&
        createPortal(
          <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
            <button type="button" className="close" aria-label="Close video" onClick={() => setOpen(false)}>✕</button>
            <div className="frame" onClick={(e) => e.stopPropagation()}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/**
 * Muted, looping clip that only downloads and plays while on screen.
 * Shows the poster image instead when the visitor prefers reduced motion.
 */
export function InViewVideo({ src, poster, className, label }: { src: string; poster: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />
  );
}
