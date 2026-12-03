"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, Maximize2, ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectData } from "@/data/projects";
import { Container, Eyebrow } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function ProjectShowcase({ project }: { project: ProjectData }) {
  const [selected, setSelected] = useState<ProjectData["gallery"][number] | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Slider state
  const gallery = project.gallery;
  const total = gallery.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  // Keep the active slide in sync with the scroll position (covers swipes, arrows and dots).
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      setIndex(Math.max(0, Math.min(total - 1, i)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [total]);

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(total - 1, i));
    el.scrollTo({ left: target * el.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (!selected) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section className="bg-paper py-20 md:py-28">
      <Container className="max-w-[960px]">
        <Eyebrow>Inside the product</Eyebrow>

        <Reveal className="mt-12 md:mt-16">
          <div
            className="relative"
            role="region"
            aria-roledescription="carousel"
            aria-label={`${project.title} screenshots`}
          >
            {/* Track: native scroll-snap gives touch/trackpad swiping for free */}
            <div
              ref={trackRef}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  goTo(index + 1);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  goTo(index - 1);
                }
              }}
              className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[20px] md:rounded-[28px] focus-visible:outline-offset-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {gallery.map((image, idx) => (
                <div
                  key={image.src}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${total}`}
                  className="w-full shrink-0 snap-center snap-always"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(image)}
                    aria-label={`Enlarge: ${image.alt}`}
                    tabIndex={idx === index ? 0 : -1}
                    className="group relative block w-full overflow-hidden rounded-[20px] md:rounded-[28px] bg-white ring-1 ring-inset ring-line"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 960px) 900px, 100vw"
                        className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.02]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100"
                    >
                      <Maximize2 size={16} strokeWidth={1.75} />
                    </span>
                  </button>
                </div>
              ))}
            </div>

            {/* Arrows: desktop only (touch screens swipe) */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                  aria-label="Previous image"
                  className="absolute left-0 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_10px_30px_-10px_rgba(11,13,18,0.35)] ring-1 ring-line transition-all hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-0 lg:flex"
                >
                  <ArrowLeft size={18} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index + 1)}
                  disabled={index === total - 1}
                  aria-label="Next image"
                  className="absolute right-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_10px_30px_-10px_rgba(11,13,18,0.35)] ring-1 ring-line transition-all hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-0 lg:flex"
                >
                  <ArrowRight size={18} strokeWidth={1.75} />
                </button>
              </>
            )}
          </div>

          {/* Caption, counter and dots */}
          <div className="mt-5 flex flex-col items-center gap-4">
            <p className="min-h-[1.5em] text-center text-[14px] text-muted" aria-live="polite">
              <span className="mr-2 tabular-nums text-ink">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              {gallery[index]?.caption || gallery[index]?.alt.replace(`${project.title} - `, "")}
            </p>
            {total > 1 && (
              <div className="flex items-center gap-2">
                {gallery.map((image, idx) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Go to image ${idx + 1}`}
                    aria-current={idx === index ? "true" : undefined}
                    className="group flex h-6 items-center justify-center px-0.5"
                  >
                    <span
                      className={cn(
                        "block h-2 rounded-full transition-all duration-500 ease-out-expo",
                        idx === index ? "w-7 bg-ink" : "w-2 bg-ink/20 group-hover:bg-ink/40"
                      )}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {project.clientQuote && (
          <figure className="mx-auto mt-20 md:mt-28 max-w-3xl text-center">
            <Reveal>
              <blockquote className="font-medium tracking-[-0.03em] text-ink leading-[1.2] text-[clamp(1.3rem,2.1vw,1.85rem)]">
                <span className="text-accent">&ldquo;</span>
                {project.clientQuote.text}
                <span className="text-accent">&rdquo;</span>
              </blockquote>
              <figcaption className="mt-10">
                <span className="block text-[16px] font-medium text-ink">{project.clientQuote.author}</span>
                <span className="mt-1 block text-[14px] text-muted">{project.clientQuote.role}</span>
              </figcaption>
            </Reveal>
          </figure>
        )}
      </Container>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md md:p-10"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[80vh] w-full max-w-6xl overflow-hidden rounded-[20px] bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={selected.src} alt={selected.alt} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image"
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
