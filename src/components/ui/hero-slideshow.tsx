"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroSlideshowProps {
  slides: HeroSlide[];
  /** Overlay content (heading, CTAs) rendered on top of the images */
  children?: ReactNode;
  /** Auto-advance interval in ms */
  interval?: number;
  className?: string;
  /** Accessible label for the slideshow region */
  label?: string;
}

/**
 * HeroSlideshow — full-width photo header with crossfading slides.
 * Auto-advances, pauses on hover/focus and respects prefers-reduced-motion.
 */
export function HeroSlideshow({
  slides,
  children,
  interval = 6000,
  className,
  label = "Bilder aus unserer Gemeinschaft",
}: HeroSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const goTo = useCallback(
    (i: number) => setIndex((i + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || reduceMotion || slides.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      interval,
    );
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, slides.length, interval]);

  if (slides.length === 0) return null;
  const current = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={cn(
        "relative isolate w-full overflow-hidden bg-charcoal-900",
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={current.src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeInOut" }}
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Legibility scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/45 to-charcoal-900/30"
        aria-hidden="true"
      />

      {children && (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          {children}
        </div>
      )}

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Bild ${i + 1} von ${slides.length} anzeigen`}
              aria-current={i === index}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-900",
                i === index ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
