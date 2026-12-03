"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quotes } from "@phosphor-icons/react/dist/ssr/Quotes";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/data/site";
import { cn } from "@/lib/utils";

const DURATION = 8; // seconds per testimonial

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <Section id="testimonials" tone="paper">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow index="06">What clients say</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6">
                Kind words from
                <br />
                <span className="text-subtle">people we&apos;ve built for.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="pause-on-hover mt-16 md:mt-20 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Client list (tabs). Horizontal scroller on small screens. */}
          <div className="min-w-0 lg:col-span-4">
            <div
              role="group"
              aria-label="Choose a client"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {testimonials.map((t, i) => {
                const selected = i === index;
                return (
                  <button
                    key={t.author}
                    type="button"
                    aria-pressed={selected}
                    aria-controls="testimonial-panel"
                    onClick={() => setIndex(i)}
                    className={cn(
                      "relative shrink-0 overflow-hidden text-left transition-colors duration-300",
                      "rounded-full border px-4 py-2.5 lg:block lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:border-line-strong lg:px-0 lg:py-5",
                      selected ? "border-ink bg-ink text-white lg:bg-transparent lg:text-ink" : "border-line-strong text-muted hover:text-ink"
                    )}
                  >
                    <span className="block whitespace-nowrap text-[15px] font-medium lg:text-[18px] lg:tracking-[-0.02em]">{t.company}</span>
                    <span className="hidden text-[14px] text-subtle lg:mt-1 lg:block">{t.author}</span>
                    {selected && (
                      <span
                        key={`timer-${index}`}
                        aria-hidden="true"
                        className="animate-fill-x absolute bottom-0 left-0 hidden h-[2px] w-full bg-accent lg:block"
                        style={{ ["--fill-duration" as string]: `${DURATION}s` }}
                        onAnimationEnd={next}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quote card */}
          <div className="min-w-0 lg:col-span-8">
            <div
              id="testimonial-panel"
              aria-live="polite"
              className="relative min-h-[460px] overflow-hidden rounded-[32px] bg-ink p-8 text-white sm:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-accent/25 blur-[120px]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full flex-col"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-medium leading-none tracking-[-0.045em] text-[clamp(2.4rem,4.2vw,3.5rem)]">{current.stat}</p>
                      <p className="mt-3 text-[14px] text-white/55">{current.statLabel}</p>
                    </div>
                    <Quotes size={44} weight="duotone" className="shrink-0 text-accent" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-10 text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-[1.45] tracking-[-0.015em] text-white/90">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <figcaption className="mt-10 flex items-center gap-4 border-t border-white/10 pt-8">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[14px] font-medium text-ink"
                    >
                      {initials(current.author)}
                    </span>
                    <span>
                      <span className="block text-[16px] font-medium">{current.author}</span>
                      <span className="block text-[14px] text-white/55">{current.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
