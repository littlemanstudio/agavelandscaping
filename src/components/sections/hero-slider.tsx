"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { UnderlineLink } from "@/components/ui/ghost-button";
import type { Locale } from "@/lib/i18n";

const slides = [
  { src: "/img/photos/hero-night-yard.jpg", width: 1600, height: 1600 },
  { src: "/img/photos/front-yard-daytime.jpg", width: 1440, height: 1440 },
  { src: "/img/photos/patio-lounge-pergola.jpg", width: 1440, height: 1078 },
];

const copy = {
  es: { cta: "Solicita tu Consulta", href: "/contacto", pause: "Pausar fotos", play: "Reanudar fotos" },
  en: { cta: "Request a Consultation", href: "/en/contacto", pause: "Pause photos", play: "Resume photos" },
} as const;

export function HeroSlider({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
  }, []);

  useEffect(() => {
    if (stopped) return;
    const id = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [stopped]);

  useEffect(() => {
    const nextIndex = (active + 1) % slides.length;
    const id = setTimeout(() => {
      setLoaded((prev) => (prev.has(nextIndex) ? prev : new Set(prev).add(nextIndex)));
    }, 3000);
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="relative flex h-dvh min-h-[560px] items-center justify-center overflow-hidden bg-ink">
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) =>
          loaded.has(index) ? (
            <Image
              key={slide.src}
              src={slide.src}
              alt=""
              fill
              sizes="100vw"
              quality={88}
              className="object-cover transition-opacity duration-[1200ms] ease-in-out"
              style={{ opacity: index === active ? 1 : 0 }}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          ) : null
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[760px] px-6 text-center text-white">
        <div className="mx-auto mb-6">
          <Image
            src="/img/logo/agave-mark.png"
            alt=""
            aria-hidden="true"
            width={494}
            height={378}
            sizes="56px"
            priority
            className="mx-auto h-10 w-auto"
          />
        </div>

        <h1 className="font-display text-[clamp(26px,7vw,56px)] font-medium uppercase tracking-[0.1em] sm:tracking-[0.32em]">
          AGAVE Landscaping PR
        </h1>

        <div className="mt-9">
          <UnderlineLink href={t.href} light>
            {t.cta}
          </UnderlineLink>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setStopped(!stopped)}
        aria-label={stopped ? t.play : t.pause}
        className="absolute bottom-5 left-5 z-10 grid size-11 place-items-center bg-black/60 text-white hover:bg-black/80"
      >
        <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d={stopped ? "M4 2l10 6-10 6z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"} /></svg>
      </button>
    </section>
  );
}
