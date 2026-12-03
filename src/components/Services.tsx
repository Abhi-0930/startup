"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow, Section, Button } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import Link from "@/components/ui/SmartLink";
import { capabilities } from "@/data/site";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Services() {
  // Which pillar is expanded (null = all closed), and which one the desktop panel shows.
  const [active, setActive] = useState<number | null>(0);
  const [panelIndex, setPanelIndex] = useState(0);
  const current = capabilities[panelIndex];

  const open = (i: number) => {
    setActive(i);
    setPanelIndex(i);
  };
  // Clicking the open item (its X) closes it; clicking another opens that one.
  const toggle = (i: number) => (active === i ? setActive(null) : open(i));

  return (
    <Section id="services" tone="paper">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow index="01">What we build</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6">
                One team for
                <br />
                <span className="text-subtle">all your software.</span>
              </h2>
            </Reveal>
          </div>
          <p className="type-lead md:col-span-4">
            Websites, AI agents, ERP systems, cloud, blockchain. Whatever you need built, we can do it.
          </p>
        </div>

        <div className="mt-16 md:mt-24 grid gap-12 lg:grid-cols-12">
          <ol className="lg:col-span-6 border-t border-line-strong">
            {capabilities.map((pillar, i) => {
              const isActive = active === i;
              const panelId = `capability-panel-${pillar.id}`;
              return (
                <li
                  key={pillar.id}
                  className="border-b border-line-strong"
                  // Mouse hover only previews the pillar in the side panel; opening/closing is click (or tap) only,
                  // so a click never fights with a hover that already opened the item.
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setPanelIndex(i);
                  }}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={isActive}
                      aria-label={isActive ? `Close ${pillar.title}` : `Open ${pillar.title}`}
                      aria-controls={panelId}
                      className="group flex w-full items-center gap-6 py-7 md:py-8 text-left"
                    >
                      <span className={cn("w-8 text-[13px] tabular-nums transition-colors", isActive ? "text-accent" : "text-subtle")}>
                        {pad(i + 1)}
                      </span>
                      <span
                        className={cn(
                          "flex-1 font-medium tracking-[-0.03em] text-[clamp(1.35rem,2vw,1.8rem)] leading-tight transition-colors duration-300",
                          isActive ? "text-ink" : "text-ink/45 group-hover:text-ink/80"
                        )}
                      >
                        {pillar.title}
                      </span>
                      <Plus
                        size={22}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={cn("shrink-0 transition-transform duration-500", isActive ? "rotate-45 text-ink" : "text-subtle")}
                      />
                    </button>
                  </h3>

                  {/* Inline detail: always on mobile, summary only on desktop (the panel shows the rest) */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-6 pl-14 text-[16px] leading-relaxed text-muted lg:pb-8">{pillar.summary}</p>
                        <ul className="flex flex-wrap gap-2 pb-8 pl-14 lg:hidden">
                          {pillar.services.map((s) => (
                            <li key={s} className="rounded-full border border-line-strong bg-white px-3.5 py-1.5 text-[13px] text-ink">
                              {s}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Desktop detail panel */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-[28px] bg-ink p-10 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-[120px]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                  aria-live="polite"
                >
                  <p className="text-[13px] tabular-nums text-white/50">
                    {pad(panelIndex + 1)} / {pad(capabilities.length)}
                  </p>
                  <p className="mt-6 text-[26px] font-medium leading-tight tracking-[-0.03em]">{current.title}</p>
                  <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
                    {current.services.map((s) => (
                      <li key={s} className="bg-ink px-5 py-5 text-[15px] leading-snug text-white/85">
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              <Link
                href="/contact"
                className="group relative mt-10 inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[15px] font-medium text-white hover:border-white"
              >
                Discuss your project
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line-strong pt-10 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-[17px] text-ink">
            Don&apos;t see what you need? <span className="text-muted">Ask us anyway. There&apos;s a good chance we&apos;ve built something like it.</span>
          </p>
          <Button href="/contact" variant="secondary">Start a project</Button>
        </div>
      </Container>
    </Section>
  );
}
