"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const items = [
  "websites",
  "mobile apps",
  "SaaS platforms",
  "AI agents",
  "automations",
  "ERP & CRM systems",
  "cloud infrastructure",
  "secure systems",
  "blockchain apps",
];

const INTERVAL = 2400;
const SLIDE_MS = 650;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

// The first item is repeated at the end so the loop can slide forward and then
// silently snap back to the start, instead of rewinding through every word.
const track = [...items, items[0]];

/**
 * "We build [websites] for businesses like yours." The word inside the pill slides
 * up to the next thing we build, and the pill resizes to fit it. Everything moves
 * with CSS transforms, so it stays smooth even on slow devices. Screen readers get
 * the full sentence once.
 */
export default function CapabilityRotator() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [widths, setWidths] = useState<number[]>([]);
  const [reduceMotion, setReduceMotion] = useState(false);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Measure every word once so the pill can size itself to the current one.
  useLayoutEffect(() => {
    const measure = () => setWidths(itemRefs.current.map((el) => el?.offsetWidth ?? 0));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", update);
    const id = window.setTimeout(update, 0);
    return () => {
      mq.removeEventListener("change", update);
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  // After sliding onto the duplicate first item, snap back to the real one without animating.
  useEffect(() => {
    if (index !== items.length) return;
    const id = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, SLIDE_MS + 20);
    return () => window.clearTimeout(id);
  }, [index]);

  const width = widths[index % items.length];
  const transition = animate ? `transform ${SLIDE_MS}ms ${EASE}` : "none";

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium tracking-[-0.03em] text-ink">
      <p className="sr-only">
        We build websites, mobile apps, SaaS platforms, AI agents, automations, ERP and CRM systems, cloud
        infrastructure, secure systems and blockchain apps for businesses like yours.
      </p>

      <span aria-hidden="true">We build</span>

      <span
        aria-hidden="true"
        className="relative inline-block h-[1.5em] overflow-hidden rounded-full bg-ink align-middle text-white"
        style={{
          width: width ? `calc(${width}px + 1.2em)` : undefined,
          transition: animate ? `width ${SLIDE_MS}ms ${EASE}` : "none",
        }}
      >
        <span
          className="block"
          style={{ transform: `translateY(calc(${-index} * 1.5em))`, transition }}
        >
          {track.map((item, i) => (
            <span key={`${item}-${i}`} className="flex h-[1.5em] items-center px-[0.6em] leading-none">
              <span
                ref={(el) => {
                  if (i < items.length) itemRefs.current[i] = el;
                }}
                className="whitespace-nowrap"
              >
                {item}
              </span>
            </span>
          ))}
        </span>
      </span>

      <span aria-hidden="true" className="text-subtle">for businesses like yours.</span>
    </div>
  );
}
