"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname } from "@/lib/i18n";

const label = { es: ["Pausar video", "Reproducir video"], en: ["Pause video", "Play video"] } as const;

export function InViewVideo({
  src,
  poster,
  className = "absolute inset-0 size-full object-cover",
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [stopped, setStopped] = useState(false);
  const locale = getLocaleFromPathname(usePathname());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || stopped) return;

    let playTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(playTimer);
        if (entry.isIntersecting) {
          // Wait out the scroll gesture before decoding starts, so playback
          // never kicks off on the same frame the video enters view (the
          // scroll-stutter culprit on mobile Safari).
          playTimer = setTimeout(() => void video.play().catch(() => {}), 150);
        } else {
          video.pause();
        }
      },
      { threshold: 0.5, rootMargin: "80px 0px" }
    );
    observer.observe(video);
    return () => {
      clearTimeout(playTimer);
      observer.disconnect();
      video.pause();
    };
  }, [stopped]);

  return (
    <>
      <video
        ref={ref}
        className={className}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="none"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => setStopped(!stopped)}
        aria-label={label[locale][stopped ? 1 : 0]}
        className="absolute right-3 top-3 z-10 grid size-11 place-items-center bg-black/60 text-white hover:bg-black/80"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
          <path d={stopped ? "M4 2l10 6-10 6z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"} />
        </svg>
      </button>
    </>
  );
}
