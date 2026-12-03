"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { Icon } from "@phosphor-icons/react";
import { PhoneCall } from "@phosphor-icons/react/dist/ssr/PhoneCall";
import { ClipboardText } from "@phosphor-icons/react/dist/ssr/ClipboardText";
import { PencilRuler } from "@phosphor-icons/react/dist/ssr/PencilRuler";
import { ChatsCircle } from "@phosphor-icons/react/dist/ssr/ChatsCircle";
import { RocketLaunch } from "@phosphor-icons/react/dist/ssr/RocketLaunch";
import { Container, Eyebrow, Button } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const steps: { title: string; description: string; outcome: string; icon: Icon }[] = [
  {
    title: "Discovery call",
    description:
      "We hop on a quick call to understand your business and what you need. No tech jargon, just a normal conversation.",
    outcome: "A clear picture of what's possible",
    icon: PhoneCall,
  },
  {
    title: "Plan & proposal",
    description:
      "We send you a clear plan with a timeline and a fixed price. You'll know exactly what you're getting before any work starts.",
    outcome: "A written plan, timeline and fixed quote",
    icon: ClipboardText,
  },
  {
    title: "Design & build",
    description:
      "We design and build it, and share progress and preview links along the way, so nothing comes as a surprise.",
    outcome: "Preview links you can click through",
    icon: PencilRuler,
  },
  {
    title: "Review & refine",
    description: "You go through everything and tell us what to change. We make the changes before moving on.",
    outcome: "A version you're happy with",
    icon: ChatsCircle,
  },
  {
    title: "Launch",
    description: "When you're happy, we launch. Everything is tested, and we keep an eye on it after it goes live.",
    outcome: "A live product, plus 3 months of free maintenance",
    icon: RocketLaunch,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

function Heading() {
  return (
    <>
      <Eyebrow index="05">How we work</Eyebrow>
      <Reveal>
        <h2 className="type-h2 mt-6">
          How a project
          <br />
          <span className="text-subtle">works with us.</span>
        </h2>
      </Reveal>
    </>
  );
}

/** A step's own progress bar, filled as the scroll moves through that step. */
function StepBar({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const scaleX = useTransform(progress, (v) => Math.min(1, Math.max(0, v * steps.length - index)));
  return (
    <span className="absolute inset-x-0 bottom-0 h-px bg-line-strong" aria-hidden="true">
      <motion.span className="block h-full origin-left bg-ink" style={{ scaleX }} />
    </span>
  );
}

/** Desktop: the section pins while the visitor scrolls through each step. */
function PinnedProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length)));
  });

  const step = steps[active];
  const StepIcon = step.icon;

  return (
    <div ref={ref} className="relative" style={{ height: `${steps.length * 75 + 25}vh` }}>
      <div className="sticky top-0 flex h-screen items-center">
        <Container>
          <div className="grid grid-cols-12 gap-16">
            <div className="col-span-5 flex flex-col">
              <Heading />
              <ol className="mt-12">
                {steps.map((s, i) => (
                  <li key={s.title} className="relative">
                    <div
                      className={cn(
                        "flex items-center gap-5 py-4 transition-colors duration-500",
                        i === active ? "text-ink" : i < active ? "text-ink/55" : "text-ink/30"
                      )}
                      aria-current={i === active ? "step" : undefined}
                    >
                      <span className="w-6 text-[13px] tabular-nums">{pad(i + 1)}</span>
                      <span className="text-[19px] font-medium tracking-[-0.02em]">{s.title}</span>
                    </div>
                    <StepBar progress={smooth} index={i} />
                  </li>
                ))}
              </ol>
              <div className="mt-10">
                <Button href="/book">Start with a call</Button>
              </div>
            </div>

            <div className="col-span-7">
              <div className="relative h-[min(560px,70vh)] overflow-hidden rounded-[32px] bg-paper ring-1 ring-line">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-10 select-none font-medium leading-none tracking-[-0.06em] text-ink/[0.05] text-[16rem]"
                >
                  {pad(active + 1)}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex h-full flex-col p-12"
                    aria-live="polite"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white ring-1 ring-line shadow-[0_10px_30px_-12px_rgba(11,13,18,0.2)]">
                      <StepIcon size={32} weight="duotone" className="text-accent" aria-hidden="true" />
                    </span>
                    <p className="mt-auto text-[14px] tabular-nums text-subtle">
                      Step {pad(active + 1)} of {pad(steps.length)}
                    </p>
                    <h3 className="mt-3 font-medium tracking-[-0.04em] text-ink text-[clamp(1.9rem,2.8vw,2.6rem)] leading-none">
                      {step.title}
                    </h3>
                    <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-muted">{step.description}</p>
                    <p className="mt-8 inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[14px] text-ink ring-1 ring-line">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      You get: {step.outcome}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

/** Mobile / tablet: a simple vertical timeline. */
function StackedProcess() {
  return (
    <Container className="py-24 md:py-32">
      <Heading />
      <ol className="mt-12 border-t border-line-strong">
        {steps.map((s, i) => {
          const StepIcon = s.icon;
          return (
            <Reveal as="li" key={s.title} className="flex gap-5 border-b border-line-strong py-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-paper ring-1 ring-line">
                <StepIcon size={24} weight="duotone" className="text-accent" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] tabular-nums text-subtle">Step {pad(i + 1)}</p>
                <h3 className="mt-1 text-[24px] font-medium tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{s.description}</p>
                <p className="mt-3 text-[14px] text-ink">You get: {s.outcome}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
      <div className="mt-10">
        <Button href="/book">Start with a call</Button>
      </div>
    </Container>
  );
}

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-20 bg-surface">
      <div className="hidden lg:block">
        <PinnedProcess />
      </div>
      <div className="lg:hidden">
        <StackedProcess />
      </div>
    </section>
  );
}
